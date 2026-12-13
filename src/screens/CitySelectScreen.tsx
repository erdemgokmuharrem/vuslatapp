import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  SectionList,
  ActivityIndicator,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import CustomHeader from '../components/common/CustomHeader';
import { City, TURKEY_PROVINCES, WORLD_CITIES } from '../data/cities';
import { cityLabel, cityMatches, cityName, countryName, findCityById, foldForSearch } from '../utils/cityNames';
import { usePrayerTimesStore } from '../store/usePrayerTimesStore';
import { useThemeStore } from '../store/useThemeStore';

/**
 * Konumdan bağımsız şehir seçimi.
 *
 * Liste tamamen çevrimdışıdır (src/data/cities.ts): konum izni verilmese de,
 * internet olmasa da şehir seçilebilir. Seçimden sonra namaz vakitleri ve
 * kıble yönü bu koordinata göre hesaplanır.
 */
export const CitySelectScreen = () => {
  const { t, i18n } = useTranslation();
  const navigation = useNavigation();
  const { getThemeObject } = useThemeStore();
  const theme = getThemeObject();

  const {
    locationMode,
    manualCityId,
    location,
    setManualLocation,
    useDeviceLocation,
  } = usePrayerTimesStore();

  const [query, setQuery] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);

  const language = i18n.language;
  const folded = useMemo(() => foldForSearch(query), [query]);

  const sections = useMemo(() => {
    const filter = (list: City[]) => list.filter((city) => cityMatches(city, folded));
    // Sıralama katlanmış ada göre: Hermes'te localeCompare'in harmanlama
    // desteği platforma göre değişiyor, katlama ise "Çorum"u "Corum" gibi
    // sıralayarak her yerde aynı sonucu veriyor.
    const byName = (a: City, b: City) => {
      const left = foldForSearch(cityName(a, language));
      const right = foldForSearch(cityName(b, language));
      return left < right ? -1 : left > right ? 1 : 0;
    };
    // Dünya listesi ülkeye göre öbeklenir; yoksa "Köln, Almanya" ile
    // "Kopenhag, Danimarka" yan yana düşüyor.
    const byCountryThenName = (a: City, b: City) => {
      const left = foldForSearch(countryName(a.countryCode, language));
      const right = foldForSearch(countryName(b.countryCode, language));
      if (left !== right) return left < right ? -1 : 1;
      return byName(a, b);
    };

    const turkey = filter(TURKEY_PROVINCES).sort(byName);
    const world = filter(WORLD_CITIES).sort(byCountryThenName);

    return [
      { key: 'turkey', title: t('city_turkey_provinces'), data: turkey },
      { key: 'world', title: t('city_other_countries'), data: world },
    ].filter((section) => section.data.length > 0);
  }, [folded, language, t]);

  const selectedCity = findCityById(manualCityId);
  const currentLabel = selectedCity
    ? cityLabel(selectedCity, language)
    : location?.city
      ? `${location.city}${location.country ? `, ${location.country}` : ''}`
      : t('city_not_selected');

  const handleSelect = async (city: City) => {
    if (busyId) return;
    setBusyId(city.id);
    try {
      await setManualLocation(city.id, {
        latitude: city.latitude,
        longitude: city.longitude,
        // Dile göre çözülen ad manualCityId'den gelir; bunlar yalnızca yedek.
        city: city.names.tr,
        country: countryName(city.countryCode, 'tr'),
      });
      if (navigation.canGoBack()) navigation.goBack();
    } finally {
      setBusyId(null);
    }
  };

  const handleUseDevice = async () => {
    if (busyId) return;
    setBusyId('__device__');
    try {
      await useDeviceLocation();
      if (navigation.canGoBack()) navigation.goBack();
    } finally {
      setBusyId(null);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundColor }]}>
      <CustomHeader title={t('select_city')} />

      <View style={[styles.currentCard, { backgroundColor: theme.cardBackgroundColor }]}>
        <View style={styles.currentRow}>
          <Ionicons
            name={locationMode === 'manual' ? 'business-outline' : 'navigate-outline'}
            size={18}
            color={theme.primaryColor}
          />
          <View style={styles.currentTexts}>
            <Text style={[styles.currentLabel, { color: theme.textColor + '99' }]}>
              {locationMode === 'manual' ? t('location_mode_manual') : t('location_mode_auto')}
            </Text>
            <Text style={[styles.currentValue, { color: theme.textColor }]} numberOfLines={1}>
              {currentLabel}
            </Text>
          </View>
        </View>

        {locationMode === 'manual' && (
          <TouchableOpacity
            style={[styles.deviceButton, { borderColor: theme.primaryColor }]}
            onPress={handleUseDevice}
            disabled={busyId !== null}
          >
            {busyId === '__device__' ? (
              <ActivityIndicator size="small" color={theme.primaryColor} />
            ) : (
              <Text style={[styles.deviceButtonText, { color: theme.primaryColor }]}>
                {t('city_use_device_location')}
              </Text>
            )}
          </TouchableOpacity>
        )}
      </View>

      <View style={[styles.searchBox, { backgroundColor: theme.cardBackgroundColor }]}>
        <Ionicons name="search" size={18} color={theme.textColor + '80'} />
        <TextInput
          style={[styles.searchInput, { color: theme.textColor }]}
          placeholder={t('city_search_placeholder')}
          placeholderTextColor={theme.textColor + '70'}
          value={query}
          onChangeText={setQuery}
          autoCorrect={false}
          autoCapitalize="none"
          returnKeyType="search"
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={() => setQuery('')} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Ionicons name="close-circle" size={18} color={theme.textColor + '70'} />
          </TouchableOpacity>
        )}
      </View>

      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.listContent}
        stickySectionHeadersEnabled={false}
        renderSectionHeader={({ section }) => (
          <Text style={[styles.sectionHeader, { color: theme.textColor + '99' }]}>
            {section.title}
          </Text>
        )}
        renderItem={({ item }) => {
          const isSelected = locationMode === 'manual' && manualCityId === item.id;
          return (
            <TouchableOpacity
              style={[
                styles.cityRow,
                {
                  backgroundColor: isSelected
                    ? theme.primaryColor + '22'
                    : theme.cardBackgroundColor,
                },
              ]}
              onPress={() => handleSelect(item)}
              disabled={busyId !== null}
            >
              <Text
                style={[
                  styles.cityName,
                  {
                    color: isSelected ? theme.primaryColor : theme.textColor,
                    fontWeight: isSelected ? '700' : '400',
                  },
                ]}
                numberOfLines={1}
              >
                {cityLabel(item, language)}
              </Text>
              {busyId === item.id ? (
                <ActivityIndicator size="small" color={theme.primaryColor} />
              ) : isSelected ? (
                <Ionicons name="checkmark-circle" size={20} color={theme.primaryColor} />
              ) : null}
            </TouchableOpacity>
          );
        }}
        ListEmptyComponent={
          <Text style={[styles.empty, { color: theme.textColor + '99' }]}>
            {t('city_no_results')}
          </Text>
        }
        ListFooterComponent={
          <Text style={[styles.attribution, { color: theme.textColor + '60' }]}>
            {t('osm_attribution')}
          </Text>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  currentCard: { marginHorizontal: 16, marginTop: 12, borderRadius: 12, padding: 14 },
  currentRow: { flexDirection: 'row', alignItems: 'center' },
  currentTexts: { flex: 1, marginLeft: 10 },
  currentLabel: { fontSize: 12, marginBottom: 2 },
  currentValue: { fontSize: 16, fontWeight: '600' },
  deviceButton: {
    marginTop: 12,
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
  },
  deviceButtonText: { fontSize: 14, fontWeight: '600' },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 4,
    paddingHorizontal: 12,
    borderRadius: 10,
    height: 44,
  },
  searchInput: { flex: 1, marginHorizontal: 8, fontSize: 15, padding: 0 },
  listContent: { paddingHorizontal: 16, paddingBottom: 24 },
  sectionHeader: { fontSize: 13, fontWeight: '700', marginTop: 16, marginBottom: 6 },
  cityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: 10,
    marginBottom: 6,
  },
  cityName: { flex: 1, fontSize: 15, marginRight: 8 },
  empty: { fontSize: 14, textAlign: 'center', marginTop: 32 },
  attribution: { fontSize: 11, textAlign: 'center', marginTop: 20 },
});

export default CitySelectScreen;
