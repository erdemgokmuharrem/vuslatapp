import React, { useEffect, useState } from 'react';
import { View, Platform, StyleSheet } from 'react-native';
import { BannerAd, BannerAdSize, TestIds } from 'react-native-google-mobile-ads';
import { useThemeStore } from '../../store/useThemeStore';
import { areAdsReady, canRequestAds, subscribeAdsState } from '../../services/adsService';
import logger from '../../utils/logger';

// Geliştirme sırasında Google'ın test reklamları, yayında gerçek reklam birimleri
// kullanılır. Test dışı ID'lerin simülatörde gösterilmesi politika ihlali sayılır.
const adUnitId = __DEV__
  ? TestIds.ADAPTIVE_BANNER
  : Platform.OS === 'ios'
    ? 'ca-app-pub-3014229693565455/6804977849' // iOS banner
    : 'ca-app-pub-3014229693565455/4783495333'; // Android banner

export const AdBanner = () => {
  const [error, setError] = useState(false);
  const [ready, setReady] = useState(areAdsReady);
  const { getThemeObject } = useThemeStore();
  const theme = getThemeObject();

  useEffect(() => subscribeAdsState(() => setReady(areAdsReady())), []);

  // Onay akışı bitmeden reklam istemiyoruz; AEA/İngiltere'de kullanıcı formu
  // reddettiyse banner hiç çizilmez.
  if (!ready || !canRequestAds()) {
    return null;
  }

  // Reklam yüklenmezse boşluk kaplamaması için null dönüyoruz. Ekran yeniden
  // açıldığında bileşen baştan bağlandığı için yeni bir deneme yapılır.
  if (error) {
    return null;
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundColor }]}>
      <BannerAd
        unitId={adUnitId}
        size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
        onAdFailedToLoad={(err) => {
          logger.error('Ad failed to load:', err);
          setError(true);
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    paddingVertical: 4,
  },
});

export default AdBanner;
