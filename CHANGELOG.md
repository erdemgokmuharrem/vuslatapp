# Changelog

## 2026-12-13

### Location-denied paths made legible (`eadf7b2`, `2419648`)

Found while writing the store review answers, by asking what a reviewer sees if
they decline the location prompt — which App Store reviewers routinely do.

The prayer times screen showed **`Location data is required`**: a raw English
`throw` from `prayerTimesApi`, rendered verbatim, untranslated in all five
languages, beside a Retry button that could not possibly help since retrying
does not change a denied permission.

`usePrayerTimesStore` now checks for a missing location before it calls the API
and sets a translatable code — `error_location_denied` or
`error_prayer_times_failed` — instead of a raw message. The screen translates
the code, and when the cause is the permission it offers "Open Settings"
(`Linking.openSettings()`) rather than a dead Retry. The qibla screen already
had a translated message but no way out of it; it got the same button.

Three keys added to all five locales (325 → 328), key sets diffed and identical.

This does **not** make the app work without location — prayer times and qibla
need coordinates and there is still no manual city entry. It only stops the
failure from looking like a crash. The manual-city option is written up as the
remaining risk in `store-metadata/inceleme-formlari.md`.

### 51 historic shrines and lodges added (`2734df7`)

The places screens held six hand-written records. They now hold 54: the three
Istanbul mosques as before, plus 51 tombs and dervish lodges from across Türkiye
— Mevlânâ, Şems-i Tebrîzî, Sadreddin Konevî, Hacı Bektâş-ı Velî, Hacı Bayrâm-ı
Velî, Yunus Emre, Somuncu Baba, Akşemseddin, Veysel Karanî, Sarı Saltuk, the
Bursa sultans, the Istanbul Mevlevîhâneleri, and the rest.

**No coordinate was invented.** Every one comes from OpenStreetMap via Nominatim
and had to clear three filters: the result must land in the expected province,
it must not be a street / neighbourhood / school / apartment, and every
distinctive word of the name must appear in the OSM record. Titles alone
(sultan, efendi, paşa, gazi, veli) do not count as distinctive — that rule is
what stops a search for "Eyüp Sultan Türbesi" from silently accepting "Sultan
Reşad Türbesi", which an earlier pass did accept. Eight records where OSM
carries the complex under its mosque's name (Hacı Bayram Veli Camii, Hz. Yuşa
Camii, Akşemseddin Camii…) were opened and confirmed one by one; the tomb sits
in the same courtyard, so the coordinate is off by tens of metres at most.

Twenty-one candidates OpenStreetMap does not carry — Sokollu Mehmed Paşa, the
Karagümrük Cerrahi âsitânesi, Şahkulu Sultan Dergâhı, Özbekler Tekkesi, Abdal
Musa and others — were left out rather than guessed at. They are listed in
`store-tools/places/README.md` so they can be added if a trustworthy coordinate
turns up.

New files: `src/data/historicPlaces.ts` (generated) and `store-tools/places/`
in the outer repo (candidate list, geocoder, generator, raw results).

OpenStreetMap data is ODbL and attribution is required, so both screens now
show `osm_attribution` under the refresh button.

Three things surfaced while doing this and are fixed in the same commit:

- **Telli Baba Türbesi had the wrong coordinate.** Its address and position
  pointed at Fatih; the shrine is on the Rumelian shore in Sarıyer. Flagged in
  the previous session, resolved here from OSM rather than by guessing.
- **`km uzaklıkta` was still hardcoded Turkish** in both screens, in all five
  languages — missed in the previous pass. Now `t('km_away')` with a `{{km}}`
  placeholder.
- **The shrines screen was still titled "of Istanbul"** while the list now spans
  the country. Retitled to "Tarihi Türbe ve Tekkeler" and its four translations,
  in the screen, the guide card and `guideData.ts`.

Place names stay Turkish, since they are proper nouns. Descriptions are stored
as `{ tr, en }` and resolved against `i18n.language`, falling back to English
for de/fr/ru — the same arrangement the du'a and hadith collections already use.

Locale files went 322 → 325 keys; the five key sets were diffed and are
identical. `tsc --noEmit` clean, `expo-doctor` 18/18, and both platform bundles
export and contain the new strings.

## 2026-12-13

### Store-readiness fixes before the first production build (`e1c90b7`)

Everything here came out of reading the code against what the store listings
claim. Nothing was taken on trust from the earlier handover notes.

**"Nearby Mosques" renamed to what it actually is.** `locationService.ts` never
queried a places API: it returns a hand-written list of three Istanbul mosques
and three Istanbul shrines, and the user's location is used only to compute each
one's distance and sort the list. A user in Berlin was shown Sultanahmet, 2,000 km
away, as a "nearby mosque" — an accurate-metadata problem under App Store 2.3 and
Play's misleading-claims rule. Renamed across every place it surfaced:

- i18n keys `nearby_mosques`/`nearby_tombs` (+ `_desc`) are now
  `historic_mosques`/`historic_tombs`, "İstanbul'un Tarihi Camileri / Türbeleri"
  and its four translations.
- `locationService` methods are `getHistoricMosques` / `getHistoricTombs`, backed
  by `historicMosqueList()` / `historicTombList()`, with a comment saying the list
  is fixed and location only orders it.
- The iOS location purpose string no longer promises nearby mosques and tombs;
  Apple reviewers read these strings.
- `index.html` and `privacy_policy.html` say the same thing. **Not pushed** — the
  policy goes live the moment it is.

**Both screens were hardcoded Turkish.** Titles, loading text, "Yol Tarifi",
"Ara", "Yenile", the visiting-etiquette card and every alert rendered in Turkish
in all five languages. Ten new keys per locale, all five files at 323 keys with
no drift.

**The Tasbih "Sound" switch was dead.** `soundEnabled` was stored and toggled but
never read, so flipping it did nothing. Removed from the screen, the store and
all five locale files; haptic feedback stays.

**UMP consent flow added.** The app requested non-personalised ads everywhere and
carried a comment admitting there was no consent flow. Google's EU user consent
policy requires a certified CMP for the EEA, Switzerland and the UK, which matters
now that German and French listings exist. `adsService` runs
`AdsConsent.gatherConsent()` before initialising the SDK, and `AdBanner` waits for
that to finish and draws nothing when consent was refused — it no longer forces
`requestNonPersonalizedAdsOnly`, so the SDK decides personalisation from consent.
Requires a GDPR message in the AdMob console (Privacy & messaging); without one no
ads serve in those countries.

**`app.json`:**

- `ITSAppUsesNonExemptEncryption: false` — App Store Connect asked the export
  compliance question on every upload.
- Removed `NSLocationAlwaysUsageDescription` and
  `NSLocationAlwaysAndWhenInUseUsageDescription`. No background location is used
  anywhere, and the keys made iOS offer "Always Allow" for no reason.
- Dropped `FOREGROUND_SERVICE` from Android permissions: nothing uses one, and
  Play makes you justify it. Also de-duplicated the location permissions, which
  were listed twice each, bare and fully qualified.

**Two factual errors in the mosque list:** Sultanahmet was described as Mimar
Sinan's work (it is Sedefkâr Mehmed Ağa's); the Süleymaniye entry read "Osmunun",
a typo, and is the one Sinan actually built.

Verified: `tsc --noEmit` clean, `expo-doctor` 18/18, and `expo export` produces
both production bundles.

## 2026-12-04

### Dropped iPad support for the 1.0 release (``1d2c6b1``)

- `ios.supportsTablet` is now `false`. With it true, App Store Connect
  requires a 13" iPad screenshot set and a reviewer judges the app on
  iPad, where these phone-first layouts stretch — a common Guideline 4.0
  rejection. iPhone-only is the safer 1.0; iPad can come back once the
  layouts are adapted.
- Android is unaffected: `supportsTablet` is an iOS-only flag.
- Must be in place before `eas build --profile production`, since it
  changes the generated `UIDeviceFamily`.
