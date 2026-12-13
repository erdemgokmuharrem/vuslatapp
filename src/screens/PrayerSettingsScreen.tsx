import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView,
  Alert
} from 'react-native';
import { useTranslation } from 'react-i18next';
import CustomHeader from '../components/common/CustomHeader';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { RootStackParamList } from '../navigation/types';
import { usePrayerTimesStore } from '../store/usePrayerTimesStore';
import { useThemeStore } from '../store/useThemeStore';
import { cityLabel, findCityById } from '../utils/cityNames';

// Calculation methods. The ids are Aladhan's method ids and are sent to the API
// unchanged, so each id must match Aladhan's numbering (api.aladhan.com/v1/methods).
const CALCULATION_METHODS = [
  { id: 3, name: 'Muslim World League' },
  { id: 2, name: 'Islamic Society of North America (ISNA)' },
  { id: 5, name: 'Egyptian General Authority of Survey' },
  { id: 4, name: 'Umm Al-Qura University, Makkah' },
  { id: 1, name: 'University of Islamic Sciences, Karachi' },
  { id: 7, name: 'Institute of Geophysics, University of Tehran' },
  { id: 8, name: 'Gulf Region' },
  { id: 9, name: 'Kuwait' },
  { id: 10, name: 'Qatar' },
  { id: 11, name: 'Majlis Ugama Islam Singapura, Singapore' },
  { id: 12, name: 'Union Organization Islamic de France' },
  { id: 13, name: 'Diyanet İşleri Başkanlığı, Turkey' },
  { id: 14, name: 'Spiritual Administration of Muslims of Russia' },
];

export const PrayerSettingsScreen = () => {
  const { t, i18n } = useTranslation();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const {
    calculationMethod, setCalculationMethod, location, locationMode, manualCityId,
    useDeviceLocation,
  } = usePrayerTimesStore();
  const { getThemeObject } = useThemeStore();
  const theme = getThemeObject();
  
  const [isRefreshingLocation, setIsRefreshingLocation] = useState(false);
  
  const handleMethodSelect = (methodId: number) => {
    setCalculationMethod(methodId);
  };
  
  // Eskiden buradaki uyarılar beş dilli uygulamada İngilizce sabitti ve mağazadaki
  // konum zaten önbellekte olduğu için "yenile" gerçekte yeni konum almıyordu.
  const handleUseDeviceLocation = async () => {
    setIsRefreshingLocation(true);
    try {
      await useDeviceLocation();
      const updated = usePrayerTimesStore.getState().location;
      if (updated) {
        Alert.alert(t('success'), t('city_device_location_updated'), [{ text: t('ok') }]);
      } else {
        Alert.alert(t('error'), t('error_location_denied'), [{ text: t('ok') }]);
      }
    } finally {
      setIsRefreshingLocation(false);
    }
  };

  const manualCity = findCityById(manualCityId);
  const locationLabel = manualCity
    ? cityLabel(manualCity, i18n.language)
    : location?.city
      ? `${location.city}${location.country ? `, ${location.country}` : ''}`
      : t('city_not_selected');
  
  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundColor }]}>
      <CustomHeader title={t('prayer_calculation_method')} />
      
      <ScrollView style={styles.content}>
        <View style={[styles.sectionCard, { backgroundColor: theme.cardBackgroundColor }]}>
          <Text style={[styles.sectionTitle, { color: theme.textColor }]}>{t('prayer_location')}</Text>

          <Text style={[styles.locationMode, { color: theme.textColor + '99' }]}>
            {locationMode === 'manual' ? t('location_mode_manual') : t('location_mode_auto')}
          </Text>
          <Text style={[styles.locationText, { color: theme.textColor }]}>
            {locationLabel}
          </Text>

          <TouchableOpacity
            style={[styles.refreshButton, { backgroundColor: theme.primaryColor }]}
            onPress={() => navigation.navigate('CitySelect')}
          >
            <Text style={styles.refreshButtonText}>{t('select_city')}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.outlineButton, { borderColor: theme.primaryColor }]}
            onPress={handleUseDeviceLocation}
            disabled={isRefreshingLocation}
          >
            <Text style={[styles.outlineButtonText, { color: theme.primaryColor }]}>
              {isRefreshingLocation ? t('loading') : t('city_use_device_location')}
            </Text>
          </TouchableOpacity>
        </View>
        
        <View style={[styles.sectionCard, { backgroundColor: theme.cardBackgroundColor }]}>
          <Text style={[styles.sectionTitle, { color: theme.textColor }]}>{t('prayer_calculation_method')}</Text>
          
          {CALCULATION_METHODS.map((method, index) => (
            <TouchableOpacity
              key={`method_${method.id}_${index}`}
              style={[
                styles.methodItem,
                calculationMethod === method.id && { backgroundColor: theme.primaryColor + '30' }
              ]}
              onPress={() => handleMethodSelect(method.id)}
            >
              <Text 
                style={[
                  styles.methodName, 
                  { 
                    color: calculationMethod === method.id ? theme.primaryColor : theme.textColor,
                    fontWeight: calculationMethod === method.id ? 'bold' : 'normal',
                  }
                ]}
              >
                {method.name}
              </Text>
              
              {calculationMethod === method.id && (
                <View style={[styles.selectedIndicator, { backgroundColor: theme.primaryColor }]} />
              )}
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  sectionCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  locationMode: {
    fontSize: 12,
    marginBottom: 4,
  },
  locationText: {
    fontSize: 16,
    marginBottom: 16,
  },
  outlineButton: {
    marginTop: 10,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
  },
  outlineButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  refreshButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  refreshButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  methodItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 8,
    marginBottom: 8,
  },
  methodName: {
    fontSize: 16,
  },
  selectedIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});

export default PrayerSettingsScreen;
