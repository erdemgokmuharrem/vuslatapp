import * as Location from 'expo-location';
import i18n from '../i18n/i18n';
import { HISTORIC_MOSQUES, HISTORIC_TOMBS, HistoricPlace, PlaceKind } from '../data/historicPlaces';
import logger from '../utils/logger';

export interface LocationCoords {
  latitude: number;
  longitude: number;
}

export interface PlaceOfWorship {
  id: string;
  name: string;
  type: PlaceKind;
  coordinates: LocationCoords;
  address: string;
  distance?: number;
  description?: string;
  phone?: string;
}

class LocationService {
  private currentLocation: LocationCoords | null = null;

  async requestLocationPermission(): Promise<boolean> {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      return status === 'granted';
    } catch (error) {
      logger.error('Error requesting location permission:', error);
      return false;
    }
  }

  async getCurrentLocation(): Promise<LocationCoords | null> {
    try {
      const hasPermission = await this.requestLocationPermission();
      if (!hasPermission) {
        logger.error('Location permission denied');
        return null;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      this.currentLocation = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      };

      return this.currentLocation;
    } catch (error) {
      logger.error('Error getting current location:', error);
      return null;
    }
  }

  calculateDistance(coord1: LocationCoords, coord2: LocationCoords): number {
    const R = 6371; // Earth's radius in kilometers
    const dLat = this.toRadians(coord2.latitude - coord1.latitude);
    const dLon = this.toRadians(coord2.longitude - coord1.longitude);
    
    const a = 
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRadians(coord1.latitude)) * 
      Math.cos(this.toRadians(coord2.latitude)) * 
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // Distance in kilometers
  }

  private toRadians(degrees: number): number {
    return degrees * (Math.PI / 180);
  }

  // Elle derlenmiş, sabit listeler: src/data/historicPlaces.ts
  // Gerçek bir "yakındaki mekânlar" araması DEĞİL — kullanıcının konumu yalnızca
  // her kaydın uzaklığını hesaplayıp listeyi sıralamak için kullanılır.
  // Ekran adları da bunu söylüyor (i18n: historic_mosques / historic_tombs).
  private toPlace(place: HistoricPlace): PlaceOfWorship {
    const tr = i18n.language?.startsWith('tr') ?? false;
    return {
      id: place.id,
      name: place.name,
      type: place.kind,
      coordinates: place.coordinates,
      address: place.address,
      description: tr ? place.description.tr : place.description.en,
      phone: place.phone,
    };
  }

  private historicMosqueList(): PlaceOfWorship[] {
    return HISTORIC_MOSQUES.map((place) => this.toPlace(place));
  }

  private historicTombList(): PlaceOfWorship[] {
    return HISTORIC_TOMBS.map((place) => this.toPlace(place));
  }

  async getHistoricMosques(userLocation?: LocationCoords): Promise<PlaceOfWorship[]> {
    try {
      const location = userLocation || await this.getCurrentLocation();
      if (!location) {
        return this.historicMosqueList();
      }

      const mosques = this.historicMosqueList();
      
      // Calculate distances and sort by proximity
      const mosquesWithDistance = mosques.map(mosque => ({
        ...mosque,
        distance: this.calculateDistance(location, mosque.coordinates)
      }));

      return mosquesWithDistance.sort((a, b) => (a.distance || 0) - (b.distance || 0));
    } catch (error) {
      logger.error('Error getting nearby mosques:', error);
      return this.historicMosqueList();
    }
  }

  async getHistoricTombs(userLocation?: LocationCoords): Promise<PlaceOfWorship[]> {
    try {
      const location = userLocation || await this.getCurrentLocation();
      if (!location) {
        return this.historicTombList();
      }

      const tombs = this.historicTombList();
      
      // Calculate distances and sort by proximity
      const tombsWithDistance = tombs.map(tomb => ({
        ...tomb,
        distance: this.calculateDistance(location, tomb.coordinates)
      }));

      return tombsWithDistance.sort((a, b) => (a.distance || 0) - (b.distance || 0));
    } catch (error) {
      logger.error('Error getting nearby tombs:', error);
      return this.historicTombList();
    }
  }

  openInMaps(coordinates: LocationCoords, name: string) {
    const url = `https://maps.apple.com/?q=${name}&ll=${coordinates.latitude},${coordinates.longitude}`;
    return url;
  }
}

export const locationService = new LocationService();
