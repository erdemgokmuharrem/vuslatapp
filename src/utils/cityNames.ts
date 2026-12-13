import { City, CityLocale, COUNTRY_NAMES, TURKEY_PROVINCES, WORLD_CITIES } from '../data/cities';

const LOCALES: CityLocale[] = ['tr', 'en', 'de', 'fr', 'ru'];

/** i18next dil kodunu ('tr-TR', 'en' …) şehir listesinin desteklediği koda indirger. */
export const toCityLocale = (language?: string): CityLocale => {
  const base = (language || 'tr').slice(0, 2).toLowerCase() as CityLocale;
  return LOCALES.includes(base) ? base : 'tr';
};

export const cityName = (city: City, language?: string): string =>
  city.names[toCityLocale(language)] || city.names.tr;

export const countryName = (countryCode: string, language?: string): string => {
  const entry = COUNTRY_NAMES[countryCode];
  if (!entry) return countryCode;
  return entry[toCityLocale(language)] || entry.tr;
};

/**
 * Listede gösterilen etiket: Türkiye içi sadece il adı, dışı "Şehir, Ülke".
 * Ülke kodu boş olan kayıtlarda (bkz. store-tools/cities/candidates.py) ülke
 * adı hiç gösterilmez.
 */
export const cityLabel = (city: City, language?: string): string =>
  city.countryCode === 'TR' || !city.countryCode
    ? cityName(city, language)
    : `${cityName(city, language)}, ${countryName(city.countryCode, language)}`;

export const findCityById = (id?: string | null): City | undefined => {
  if (!id) return undefined;
  return TURKEY_PROVINCES.find((c) => c.id === id) || WORLD_CITIES.find((c) => c.id === id);
};

// Türkçe'ye özgü harfler: 'İ'.toLowerCase() birleşik nokta üretip saf altdizi
// karşılaştırmasını bozuyor, 'ı' ise 'i' ile eşleşmiyor. Önce elle katlıyoruz.
const FOLD: Array<[RegExp, string]> = [
  [/[İIı]/g, 'i'],
  [/[şŞ]/g, 's'],
  [/[ğĞ]/g, 'g'],
  [/[üÜ]/g, 'u'],
  [/[öÖ]/g, 'o'],
  [/[çÇ]/g, 'c'],
];

/** Aksan ve Türkçe harf farklarını yok sayan arama anahtarı. */
export const foldForSearch = (input: string): string => {
  let text = input || '';
  for (const [pattern, replacement] of FOLD) text = text.replace(pattern, replacement);
  text = text.toLowerCase();
  // Hermes'te normalize var, yine de yokluğunda arama bozulmasın.
  if (typeof text.normalize === 'function') {
    text = text.normalize('NFD').replace(/[̀-ͯ]/g, '');
  }
  return text.trim();
};

/**
 * Şehri aranan metinle eşleştirir. Kullanıcı kendi dilinde de, şehrin yerel
 * adıyla da ("Köln" / "Cologne"), ülke adıyla da ("Almanya" / "Germany")
 * arayabilsin diye bütün dillerdeki adlara bakılır.
 */
export const cityMatches = (city: City, foldedQuery: string): boolean => {
  if (!foldedQuery) return true;
  for (const locale of LOCALES) {
    const name = city.names[locale];
    if (name && foldForSearch(name).includes(foldedQuery)) return true;
  }
  const country = COUNTRY_NAMES[city.countryCode];
  if (country) {
    for (const locale of LOCALES) {
      if (foldForSearch(country[locale]).includes(foldedQuery)) return true;
    }
  }
  return false;
};
