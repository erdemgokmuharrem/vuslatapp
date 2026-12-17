import { Platform } from 'react-native';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Types for prayer times data
/** Vakit anahtarları; gösterim sırası da budur. */
export const PRAYER_KEYS = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'] as const;
export type PrayerKey = (typeof PRAYER_KEYS)[number];

export interface PrayerTimes {
  /** Şehrin yerel duvar saati, "HH:MM" — ekranda gösterilen değer. */
  fajr: string;
  sunrise: string;
  dhuhr: string;
  asr: string;
  maghrib: string;
  isha: string;
  date: string;
  /**
   * Her vaktin mutlak anı (epoch ms).
   *
   * Aladhan vakitleri **seçilen şehrin** yerel saatiyle döndürüyor; cihaz başka
   * bir saat dilimindeyse "sonraki vakit", geri sayım ve bildirim zamanlaması
   * cihaz saatine göre hesaplandığında şaşıyordu. ISO-8601 biçimi (iso8601=true)
   * her vakti şehrin UTC farkıyla verdiği için mutlak an buradan çıkarılıyor ve
   * bütün zaman hesapları bunun üzerinden yapılıyor.
   *
   * Eski önbellekten gelen kayıtlarda bulunmaz; o durumda cihaz saatine düşülür.
   */
  at?: Partial<Record<PrayerKey, number>>;
  /** Şehrin UTC farkı (dakika), cihazınkiyle karşılaştırmak için. */
  utcOffsetMinutes?: number;
  /** IANA saat dilimi, ör. "Europe/Berlin". */
  timezone?: string;
}

export interface PrayerTimesResponse {
  code: number;
  status: string;
  data: {
    timings: {
      Fajr: string;
      Sunrise: string;
      Dhuhr: string;
      Asr: string;
      Maghrib: string;
      Isha: string;
    };
    date: {
      readable: string;
      timestamp: string;
      gregorian: {
        date: string;
        format: string;
        day: string;
        weekday: { en: string };
        month: { number: number; en: string };
        year: string;
      };
      hijri: {
        date: string;
        format: string;
        day: string;
        weekday: { en: string; ar: string };
        month: { number: number; en: string; ar: string };
        year: string;
      };
    };
    meta: {
      latitude: number;
      longitude: number;
      timezone: string;
      method: {
        id: number;
        name: string;
        params: { [key: string]: number };
      };
      latitudeAdjustmentMethod: string;
      midnightMode: string;
      school: string;
      offset: { [key: string]: number };
    };
  }[];
}

export interface LocationData {
  latitude: number;
  longitude: number;
  city?: string;
  country?: string;
}

// Default calculation method: 13 = Diyanet İşleri Başkanlığı (Aladhan method id)
const DEFAULT_METHOD = 13;

// Cache keys
// v2: kayıtlara mutlak an (`at`) eklendi; eski kayıtlar bu bilgiyi taşımadığı
// için anahtar sürümlendi, aksi halde güncelleme sonrası gün boyu eski veri
// okunurdu.
const PRAYER_TIMES_CACHE_KEY = 'prayer_times_cache_v2';
const LOCATION_CACHE_KEY = 'location_cache';

/**
 * Get user's current location
 */
export const getCurrentLocation = async (): Promise<LocationData | null> => {
  try {
    // Check if we have cached location data
    const cachedLocationData = await AsyncStorage.getItem(LOCATION_CACHE_KEY);
    if (cachedLocationData) {
      return JSON.parse(cachedLocationData);
    }

    // Request location permissions
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      console.log('Permission to access location was denied');
      return null;
    }

    // Get current location
    const location = await Location.getCurrentPositionAsync({});
    const { latitude, longitude } = location.coords;

    // Get location name (reverse geocoding)
    const [geocode] = await Location.reverseGeocodeAsync({ latitude, longitude });
    
    const locationData: LocationData = {
      latitude,
      longitude,
      city: geocode?.city || undefined,
      country: geocode?.country || undefined,
    };

    // Cache location data
    await AsyncStorage.setItem(LOCATION_CACHE_KEY, JSON.stringify(locationData));
    
    return locationData;
  } catch (error) {
    console.error('Error getting location:', error);
    return null;
  }
};

/**
 * Forget the cached device location.
 *
 * getCurrentLocation() önbelleği süresiz tuttuğu için, kullanıcı elle şehir
 * seçtikten sonra cihaz konumuna dönerse eski koordinat geri gelirdi.
 */
export const clearCachedLocation = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(LOCATION_CACHE_KEY);
  } catch (error) {
    console.error('Error clearing cached location:', error);
  }
};

/**
 * "2026-12-17T06:28:00+01:00" -> "06:28".
 *
 * Date nesnesine çevirmeden, metinden okunur: Date'e çevirmek değeri cihazın
 * saat dilimine kaydırır ve ekranda yanlış saat gösterirdi.
 */
const wallClock = (iso: string): string => {
  const match = /T(\d{2}):(\d{2})/.exec(iso || '');
  if (match) return `${match[1]}:${match[2]}`;
  // iso8601 kapalıysa Aladhan "06:28 (CET)" biçiminde dönebiliyor.
  const plain = /^(\d{1,2}):(\d{2})/.exec((iso || '').trim());
  return plain ? `${plain[1].padStart(2, '0')}:${plain[2]}` : iso;
};

/** ISO-8601 metnindeki UTC farkını dakika olarak verir ("+01:00" -> 60). */
const offsetMinutes = (iso: string): number | undefined => {
  const match = /([+-])(\d{2}):(\d{2})$/.exec(iso || '');
  if (match) {
    const value = parseInt(match[2], 10) * 60 + parseInt(match[3], 10);
    return match[1] === '-' ? -value : value;
  }
  return /Z$/.test(iso || '') ? 0 : undefined;
};

/**
 * Fetch prayer times from the API
 */
export const fetchPrayerTimes = async (
  date: Date = new Date(),
  location?: LocationData,
  method: number = DEFAULT_METHOD
): Promise<PrayerTimes | null> => {
  try {
    // Get location if not provided
    const locationData = location || await getCurrentLocation();
    if (!locationData) {
      throw new Error('Location data is required');
    }

    const { latitude, longitude } = locationData;
    
    // Format date for API
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    
    // Check cache first
    const cacheKey = `${PRAYER_TIMES_CACHE_KEY}_${year}_${month}_${day}_${latitude.toFixed(2)}_${longitude.toFixed(2)}_${method}`;
    const cachedData = await AsyncStorage.getItem(cacheKey);
    
    if (cachedData) {
      return JSON.parse(cachedData);
    }
    
    // iso8601=true: her vakit "2026-12-17T06:28:00+01:00" gibi, şehrin UTC
    // farkıyla birlikte geliyor. Duvar saatini de mutlak anı da buradan
    // çıkarıyoruz; cihazın saat dilimine hiç bakılmıyor.
    const url = `https://api.aladhan.com/v1/timings/${day}-${month}-${year}?latitude=${latitude}&longitude=${longitude}&method=${method}&iso8601=true`;
    
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.code === 200 && data.status === 'OK') {
      const timings = data.data.timings;
      const raw: Record<PrayerKey, string> = {
        fajr: timings.Fajr,
        sunrise: timings.Sunrise,
        dhuhr: timings.Dhuhr,
        asr: timings.Asr,
        maghrib: timings.Maghrib,
        isha: timings.Isha,
      };

      const at: Partial<Record<PrayerKey, number>> = {};
      const display = {} as Record<PrayerKey, string>;
      for (const key of PRAYER_KEYS) {
        display[key] = wallClock(raw[key]);
        const instant = Date.parse(raw[key]);
        if (!Number.isNaN(instant)) at[key] = instant;
      }

      const prayerTimes: PrayerTimes = {
        ...display,
        date: data.data.date.readable,
        at: Object.keys(at).length === PRAYER_KEYS.length ? at : undefined,
        utcOffsetMinutes: offsetMinutes(raw.fajr),
        timezone: data.data.meta?.timezone,
      };
      
      // Cache the data
      await AsyncStorage.setItem(cacheKey, JSON.stringify(prayerTimes));
      
      return prayerTimes;
    }
    
    return null;
  } catch (error) {
    console.error('Error fetching prayer times:', error);
    return null;
  }
};

export interface NextPrayer {
  name: string;
  /** Şehrin yerel duvar saati, gösterim için. */
  time: string;
  /** Vaktin mutlak anı (epoch ms). Eski önbellek kayıtlarında bulunmaz. */
  at?: number;
}

/** Bir gün, milisaniye. */
const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Sıradaki vakti bulur.
 *
 * Mutlak an varsa karşılaştırma `Date.now()` ile yapılır; böylece cihaz hangi
 * saat diliminde olursa olsun sonuç doğrudur. Yoksa (eski önbellek kaydı)
 * eskisi gibi cihazın duvar saatine göre karşılaştırılır.
 */
export const getNextPrayer = (prayerTimes: PrayerTimes): NextPrayer | null => {
  if (!prayerTimes) return null;

  const at = prayerTimes.at;
  if (at) {
    const now = Date.now();
    for (const key of PRAYER_KEYS) {
      const instant = at[key];
      if (instant !== undefined && instant > now) {
        return { name: key, time: prayerTimes[key], at: instant };
      }
    }
    // Günün bütün vakitleri geçtiyse sıradaki, yarının imsakı. Yarının verisi
    // henüz çekilmediği için bugünkü imsak bir gün ileri alınıyor; gerçek
    // değerden birkaç dakika sapar, gün dönünce yerine doğrusu gelir.
    const fajr = at.fajr;
    return {
      name: 'fajr',
      time: prayerTimes.fajr,
      at: fajr !== undefined ? fajr + DAY_MS : undefined,
    };
  }

  const now = new Date();
  const currentTimeInMinutes = now.getHours() * 60 + now.getMinutes();

  for (const key of PRAYER_KEYS) {
    const value = prayerTimes[key];
    if (!value) continue;
    const [hours, minutes] = value.split(':').map(Number);
    if (hours * 60 + minutes > currentTimeInMinutes) {
      return { name: key, time: value };
    }
  }

  return { name: 'fajr', time: prayerTimes.fajr };
};

/**
 * Sıradaki vakte kalan süreyi dakika olarak verir.
 *
 * Biçimlendirme ekranda, kullanıcının diline göre yapılır: burada metin
 * üretilirse "8h 0m" gibi İngilizce bir kısaltma beş dile birden sızıyordu.
 */
export const getMinutesUntilNextPrayer = (nextPrayer: NextPrayer | null): number => {
  if (!nextPrayer) return 0;

  if (nextPrayer.at !== undefined) {
    return Math.max(0, Math.round((nextPrayer.at - Date.now()) / 60000));
  }

  const now = new Date();
  const [hours, minutes] = nextPrayer.time.split(':').map(Number);
  if (Number.isNaN(hours) || Number.isNaN(minutes)) return 0;

  const prayerTime = new Date();
  prayerTime.setHours(hours, minutes, 0, 0);
  if (prayerTime.getTime() <= now.getTime()) {
    prayerTime.setDate(prayerTime.getDate() + 1);
  }
  return Math.max(0, Math.round((prayerTime.getTime() - now.getTime()) / 60000));
};
