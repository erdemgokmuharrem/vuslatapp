import { Platform } from 'react-native';
import mobileAds, { AdsConsent } from 'react-native-google-mobile-ads';
import {
  getTrackingPermissionsAsync,
  requestTrackingPermissionsAsync,
} from 'expo-tracking-transparency';
import logger from '../utils/logger';

let initialized = false;

/**
 * Reklam istenebilir mi? AEA/İngiltere dışında UMP "gerekli değil" dediği için
 * bu her zaman true döner. AEA içinde kullanıcı onay formunu reddederse false olur
 * ve banner hiç çizilmez — Google'ın AB kullanıcı onayı politikası bunu şart koşuyor.
 *
 * Varsayılan true: UMP'ye hiç ulaşılamazsa (ağ yok, form tanımsız) reklamların
 * tamamen kesilmemesi için güvenli taraf bu.
 */
let adsAllowed = true;

/** Onay akışı ve SDK başlatma tamamlandı mı. */
let adsReady = false;

type Listener = () => void;
const listeners = new Set<Listener>();

const notify = () => listeners.forEach((l) => l());

export const canRequestAds = (): boolean => adsAllowed;

export const areAdsReady = (): boolean => adsReady;

/**
 * Reklam durumu değiştiğinde haber verir. Banner bu sayede, onay akışı bitmeden
 * reklam istemek yerine hazır olmayı bekler; aksi halde AEA'da onay alınmadan
 * istek gidebilirdi.
 */
export const subscribeAdsState = (listener: Listener): (() => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

/**
 * Google Mobile Ads SDK'sını başlatır.
 *
 * Sıra önemli:
 *  1. UMP (Google User Messaging Platform) — AEA/İngiltere'deki kullanıcıya GDPR
 *     onay formunu gösterir. Form yalnızca gerekliyse açılır; Türkiye'de hiçbir şey
 *     görünmez. Formun AdMob konsolunda tanımlı olması gerekir
 *     (Gizlilik ve mesajlaşma → GDPR).
 *  2. ATT (yalnızca iOS) — Apple'ın izleme izni. UMP formundan sonra sorulmalı.
 *  3. SDK başlatma.
 *
 * Reklam kişiselleştirmesini SDK'nın kendisi onay durumuna göre belirler;
 * uygulama ayrıca requestNonPersonalizedAdsOnly göndermez.
 */
export const initializeAds = async (): Promise<void> => {
  if (initialized) return;

  try {
    try {
      const info = await AdsConsent.gatherConsent();
      // canRequestAds yalnızca kesin bir cevap geldiğinde dikkate alınır.
      if (typeof info?.canRequestAds === 'boolean') {
        adsAllowed = info.canRequestAds;
      }
    } catch (error) {
      // Onay akışı başarısız olursa reklamları kesmiyoruz; SDK onaysız durumda
      // zaten kişiselleştirilmemiş reklam sunar.
      logger.error('Error gathering ads consent:', error);
    }

    if (Platform.OS === 'ios') {
      const { status } = await getTrackingPermissionsAsync();
      if (status === 'undetermined') {
        await requestTrackingPermissionsAsync();
      }
    }

    await mobileAds().initialize();
    initialized = true;
  } catch (error) {
    logger.error('Error initializing ads:', error);
  } finally {
    // Başlatma başarısız olsa bile banner'ı sonsuza dek bekletmiyoruz; SDK
    // kendi içinde yeniden deniyor.
    adsReady = true;
    notify();
  }
};

export default initializeAds;
