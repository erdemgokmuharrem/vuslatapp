import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { 
  PrayerTimes, 
  LocationData, 
  fetchPrayerTimes, 
  getCurrentLocation, 
  clearCachedLocation,
  getNextPrayer,
  getMinutesUntilNextPrayer,
  NextPrayer,
  PRAYER_KEYS
} from '../api/prayerTimesApi';
import * as Notifications from 'expo-notifications';
import i18n from '../i18n/i18n';
import logger from '../utils/logger';

export type LocationMode = 'auto' | 'manual';

interface PrayerTimesState {
  prayerTimes: PrayerTimes | null;
  location: LocationData | null;
  /** 'manual' iken cihaz konumu hiç istenmez; koordinat seçilen şehirden gelir. */
  locationMode: LocationMode;
  /** Elle seçilen şehrin kimliği (src/data/cities.ts). Ad, dile göre çözülür. */
  manualCityId: string | null;
  calculationMethod: number;
  autoSilentMode: boolean;
  nextPrayer: NextPrayer | null;
  /** Sıradaki vakte kalan dakika; metne ekranda, kullanıcının diline göre çevrilir. */
  minutesUntilNextPrayer: number;
  isLoading: boolean;
  error: string | null;
  notificationsEnabled: boolean;
  scheduledNotifIds: string[];
  
  // Actions
  fetchPrayerTimesForToday: () => Promise<void>;
  fetchPrayerTimesForDate: (date: Date) => Promise<void>;
  setManualLocation: (cityId: string, location: LocationData) => Promise<void>;
  useDeviceLocation: () => Promise<void>;
  setCalculationMethod: (method: number) => void;
  toggleAutoSilentMode: () => void;
  toggleNotifications: () => void;
  updateNextPrayer: () => void;
  schedulePrayerNotifications: () => Promise<void>;
}

export const usePrayerTimesStore = create<PrayerTimesState>()(
  persist(
    (set, get) => ({
      prayerTimes: null,
      location: null,
      locationMode: 'auto',
      manualCityId: null,
      calculationMethod: 13, // Diyanet İşleri Başkanlığı (Aladhan method id)
      autoSilentMode: false,
      nextPrayer: null,
      minutesUntilNextPrayer: 0,
      isLoading: false,
      error: null,
      notificationsEnabled: true,
      scheduledNotifIds: [],
      
      fetchPrayerTimesForToday: async () => {
        set({ isLoading: true, error: null });
        try {
          // Elle şehir seçildiyse koordinat zaten elde: konum izni hiç istenmez.
          let location = get().location;
          if (!location && get().locationMode !== 'manual') {
            location = await getCurrentLocation();
            if (location) set({ location });
          }

          // Konum yoksa API'yi hiç çağırma: aksi halde ekranda ham İngilizce
          // "Location data is required" görünüyordu. Ekran bu kodu çeviriyor.
          if (!location) {
            set({ error: 'error_location_denied' });
            return;
          }

          // Fetch prayer times for today
          const prayerTimes = await fetchPrayerTimes(
            new Date(),
            location,
            get().calculationMethod
          );
          
          if (prayerTimes) {
            set({ prayerTimes });
            get().updateNextPrayer();
            await get().schedulePrayerNotifications();
          } else {
            set({ error: 'error_prayer_times_failed' });
          }
        } catch (error) {
          logger.error('Error fetching prayer times:', error);
          set({ error: 'error_prayer_times_failed' });
        } finally {
          set({ isLoading: false });
        }
      },
      
      fetchPrayerTimesForDate: async (date: Date) => {
        set({ isLoading: true, error: null });
        try {
          // Elle şehir seçildiyse koordinat zaten elde: konum izni hiç istenmez.
          let location = get().location;
          if (!location && get().locationMode !== 'manual') {
            location = await getCurrentLocation();
            if (location) set({ location });
          }

          if (!location) {
            set({ error: 'error_location_denied' });
            return;
          }

          // Fetch prayer times for the specified date
          const prayerTimes = await fetchPrayerTimes(
            date,
            location,
            get().calculationMethod
          );
          
          if (prayerTimes) {
            set({ prayerTimes });
            get().updateNextPrayer();
          } else {
            set({ error: 'error_prayer_times_failed' });
          }
        } catch (error) {
          logger.error('Error fetching prayer times for date:', error);
          set({ error: 'error_prayer_times_failed' });
        } finally {
          set({ isLoading: false });
        }
      },
      
      // Kullanıcının elle seçtiği şehre geçer. Konum izni gerekmez; bu yüzden
      // izin reddedilse de namaz vakitleri çalışır.
      setManualLocation: async (cityId: string, location: LocationData) => {
        set({
          locationMode: 'manual',
          manualCityId: cityId,
          location,
          prayerTimes: null,
          nextPrayer: null,
          minutesUntilNextPrayer: 0,
          error: null,
        });
        await get().fetchPrayerTimesForToday();
      },

      // Cihaz konumuna döner. Eski koordinat geri gelmesin diye önbellek silinir.
      useDeviceLocation: async () => {
        await clearCachedLocation();
        set({
          locationMode: 'auto',
          manualCityId: null,
          location: null,
          prayerTimes: null,
          nextPrayer: null,
          minutesUntilNextPrayer: 0,
          error: null,
        });
        await get().fetchPrayerTimesForToday();
      },

      setCalculationMethod: (method: number) => {
        set({ calculationMethod: method });
        // Refetch prayer times with new method
        get().fetchPrayerTimesForToday();
      },
      
      toggleAutoSilentMode: () => {
        set((state) => ({ autoSilentMode: !state.autoSilentMode }));
      },
      
      toggleNotifications: () => {
        const newState = !get().notificationsEnabled;
        set({ notificationsEnabled: newState });
        get().schedulePrayerNotifications();
      },
      
      updateNextPrayer: () => {
        const { prayerTimes } = get();
        if (prayerTimes) {
          const nextPrayer = getNextPrayer(prayerTimes);
          set({ nextPrayer, minutesUntilNextPrayer: getMinutesUntilNextPrayer(nextPrayer) });
        }
      },
      
      schedulePrayerNotifications: async () => {
        const { prayerTimes, notificationsEnabled, scheduledNotifIds } = get();
        
        // Cancel previously scheduled notifications
        for (const id of scheduledNotifIds) {
          try {
            await Notifications.cancelScheduledNotificationAsync(id);
          } catch (e) {}
        }
        set({ scheduledNotifIds: [] });
        
        if (!notificationsEnabled || !prayerTimes) return;
        
        // Request permissions
        const { status } = await Notifications.getPermissionsAsync();
        if (status !== 'granted') {
          const { status: newStatus } = await Notifications.requestPermissionsAsync();
          if (newStatus !== 'granted') return;
        }

        const newIds: string[] = [];
        const now = Date.now();

        for (const key of PRAYER_KEYS) {
          // Vaktin mutlak anı: cihaz başka bir saat diliminde olsa bile bildirim
          // doğru anda düşer. Eski önbellek kaydında yoksa duvar saatine düşülür.
          let prayerAt = prayerTimes.at?.[key];
          if (prayerAt === undefined) {
            const timeStr = prayerTimes[key];
            if (!timeStr) continue;
            const [hours, minutes] = timeStr.split(':').map(Number);
            if (Number.isNaN(hours) || Number.isNaN(minutes)) continue;
            const fallback = new Date();
            fallback.setHours(hours, minutes, 0, 0);
            prayerAt = fallback.getTime();
          }

          // 10 mins before
          const notifyAt = prayerAt - 10 * 60000;

          if (notifyAt > now) {
            try {
              const id = await Notifications.scheduleNotificationAsync({
                content: {
                  title: i18n.t('prayer_notification_title'),
                  body: i18n.t('prayer_notification_body', { prayer: i18n.t(`prayer_${key}`) }),
                  sound: true,
                },
                trigger: {
                  type: Notifications.SchedulableTriggerInputTypes.DATE,
                  date: new Date(notifyAt),
                },
              });
              newIds.push(id);
            } catch (err) {
              logger.error(`Error scheduling notification for ${key}:`, err);
            }
          }
        }
        
        set({ scheduledNotifIds: newIds });
      },
    }),
    {
      name: 'prayer-times-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
