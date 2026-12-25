# Changelog

## 2026-12-25

### The place lists more than doubled: 121 mosques, shrines and lodges

`historicPlaces.ts` went from 54 records to **121** — 61 mosques, 56 shrines,
4 dervish lodges — all geocoded against OpenStreetMap, none written by hand.

- **Mosques now cover 20 provinces**, not just Istanbul. Edirne (Selimiye,
  Üç Şerefeli, Eski Cami), Bursa (Ulu Cami, Yeşil, Emîr Sultan, Muradiye),
  Konya, Ankara, and Divriği, Diyarbakır, Şanlıurfa, Mardin, Erzurum, Kayseri,
  Amasya, Niğde, Manisa, İzmir, Antalya, Adana, Gaziantep, Trabzon, Kastamonu,
  Malatya, Elazığ, Kütahya, Afyon.
- **Ten shrines added**: Ertuğrul Gazi, Yıldırım Bayezid, Sokollu Mehmed Paşa,
  Turhan Hatice Sultan, Gülbahar Hatun, Hz. Eyyûb, Ashâb-ı Kehf, Dede Korkut,
  Pîr Sultan Abdal, Köprülü-era additions.
- The screen is now **"Türkiye'nin Tarihi Camileri"** in all five languages;
  it was "İstanbul'un…", which the wider list would have made false.

### The three mosques were the only hand-written coordinates — not any more

`gen_ts.py` held Sultanahmet, Süleymaniye and Fatih as literals, while the
README claimed every coordinate came from OpenStreetMap. Mosques now go
through the same geocoding and verification path as the shrines; only the two
phone numbers stay hand-written, since OSM does not carry them.

### Three fixes to the geocoding pipeline

- **`expect` is now district-level.** Province alone is not enough: every
  province has an "Ulu Camii". Province-level matching had silently picked the
  mosque in Gürsu for Bursa Ulu Camii, Bünyan for Kayseri, Nizip for Gaziantep,
  Arapgir for Malatya, Kocaköy for Diyarbakır and Akşehir for Konya Selimiye —
  six wrong coordinates that would have sent people to the wrong town.
- **Mosque candidates must be tagged as places of worship in OSM.** Bus stops
  and tea gardens carry the mosque's name; in Edirne, "Üç Şerefeli Camii Çay
  Bahçesi" was the first result for the mosque.
- **A name with no distinguishing word must still resemble the OSM record.**
  Previously the name check was skipped entirely for names like "Ulu Camii",
  leaving the location filter alone to decide.
- `geocode.py --slugs a,b,c` re-queries only those records and keeps the rest,
  so fixing a handful no longer costs the full ~40-minute run.

### Not in the list

26 candidates are absent because OpenStreetMap has no record for them —
Nuruosmaniye, Sokollu Mehmed Paşa (Kadırga), Konya Alâeddin, Erzurum Lala
Mustafa Paşa, Safranbolu Köprülü, and 21 shrines. Their searches really did
come back empty (confirmed against the HTTP responses, so this is not a silent
network failure). Guessing coordinates would be worse than omitting them;
`store-tools/places/README.md` lists each one.

### Also

- `guideData.ts` claimed each mosque entry shows "prayer times and special
  programmes". It shows the district, a one-line note and sometimes a phone
  number. Corrected.

## 2026-12-25

### The map view is gone, and with it the Google Maps dependency

Android's Google Maps SDK needs an API key, and Google issues one only to a
Cloud project with a billing account — a card on file — even though the usage
itself is free (mobile maps without a map ID are unlimited and unbilled). The
app owner chose not to put a card down, so the map view was removed instead.

It was already secondary. Both screens defaulted to `showMap = false`, so they
opened as a list; the map was behind an icon in the header.

- `react-native-maps` removed from the dependencies. The JS bundle lost ~70 KB
  and the Android build no longer links the Maps SDK at all — the generated
  `AndroidManifest.xml` has no Maps entry of any kind.
- `NearbyMosquesScreen` and `NearbyTombsScreen` lost the toggle, the map branch
  and the map styles. The list is now the only view. Each row still shows the
  distance and still has a **Yol Tarifi** button, which opens the phone's own
  maps app through `Linking.openURL` — no key, no API call.
- Every text that promised a map was corrected, since the listing has to match
  what the app does (App Store 2.3): the in-app descriptions in five languages,
  `guideData.ts`, the store full descriptions in five languages, the landing
  page and the privacy policy.
- Verified against the bundle: `haritada`, `Karte`, `carte`, `карте`,
  `on the map`, `MapView` and `react-native-maps` all occur zero times.

## 2026-12-23

### Translators are credited while reading, not just in the picker

Every Qur'an translation the app serves is copyrighted (`tr.diyanet`,
`en.sahih`, `de.aburida`, `fr.hamidullah`, `ru.kuliev`). The translator was
named in the translation-language picker but not on the reading screen, which
showed only a flag and a language code.

- `src/api/quranApi.ts` gains `TRANSLATION_SOURCES` — edition id, language
  name, translator, flag and short code in one record. The screen and the
  fetcher now read the edition from the same place instead of each keeping
  their own copy; the old if-chain is gone.
- The reading screen shows `Meal: Diyanet İşleri Başkanlığı` (localized via the
  new `quran_translation_credit` key) above the ayah list whenever a
  translation is on.
- The picker's list is generated from `TRANSLATION_SOURCES`, so adding a
  language no longer means editing two places.

### Two written guides were unreachable

`src/data/guideData.ts` holds twelve guide topics. Ten of them had since been
given dedicated screens, but **Hac ve Umre Rehberi** (ihram, tawaf, sa'y) and
**Cuma Hutbeleri** existed nowhere else in the app and nothing navigated to
`GuideDetail`, so that content never reached a user.

- Both are now listed on the Guide screen. `GuideItem` gained an optional
  `guideId`, and `handleItemPress` passes it through with the localized title.
- `GuideDetailScreen`'s hardcoded Turkish "content not ready" message became
  `t('guide_content_missing')` now that the screen is reachable in all five
  languages.
- Nothing was deleted. The guide bodies stay Turkish-only, which matches every
  other guide screen in the app.

### Build numbers are handled by EAS, not by hand

`eas.json` had no `appVersionSource` and no `autoIncrement`, so the first
`eas build` would have stopped to ask, and the second Play submission would
have been rejected for reusing `versionCode 1`.

- `cli.appVersionSource: "remote"` — EAS keeps the build number server-side.
- `build.production.autoIncrement: true` — `buildNumber` and `versionCode`
  rise on every production build. `version` in app.json stays manual, since
  that is the number users see.
- Verified with `eas config --profile production --platform ios`, which
  resolves without prompting.

### The iOS deployment-target fix survives prebuild

`ios/` is gitignored and regenerated by every `expo prebuild`, so the manual
`Podfile` patch that raised pods below iOS 15.1 was wiped each time.

- Added `expo-build-properties` with `ios.deploymentTarget: "15.1"`. On its
  own this only sets the Podfile's `platform :ios` line — **verified
  insufficient**: after a clean prebuild, 8 build configurations were still
  below 15.1 (Google-Mobile-Ads-SDK and UserMessagingPlatform at 12.0,
  react-native-maps at 11.0, RNCAsyncStorage at 13.4), because a podspec's own
  lower target overrides the platform line.
- Added `plugins/withPodDeploymentTarget.js`, a config plugin that re-inserts
  the `post_install` bump. It anchors on `react_native_post_install(` and the
  first `  end` after it, so the Expo version's argument list can change
  without breaking it, and a marker comment keeps it idempotent.
- Verified end to end: clean `expo prebuild` + `pod install` → all 218 build
  configurations at 15.1, none below. `expo prebuild --platform android`
  still succeeds; the mod is iOS-only.

## 2026-12-17

### Prayer times no longer depend on the phone's timezone

The times on screen were always right, but everything derived from them —
which prayer is next, the countdown, and when notifications fire — was
computed against the device clock while Aladhan returns the times in the
**chosen city's** local time. Pick a city in another timezone and the
countdown drifted by the offset and notifications fired at the wrong
moment. With manual city selection added, that became reachable.

Aladhan is now called with `iso8601=true`, so every prayer arrives as
`2026-12-17T06:28:00+01:00` — the city's wall clock *and* its UTC offset
in one field. The displayed string is read from the text (converting to a
`Date` would shift it into the device's zone), and `Date.parse` gives the
absolute instant that all time arithmetic now uses. No `Intl` timezone
support is required, so iOS and Android behave identically.

- `PrayerTimes` gains `at` (epoch ms per prayer), `utcOffsetMinutes` and
  `timezone`. All optional: records from the old cache still work and fall
  back to the previous device-clock behaviour.
- The prayer-times cache key is versioned to `_v2`, so upgrading does not
  read a day of old records that lack the instants.
- When the chosen city's clock differs from the phone's, the screen now
  says "Times are shown in <city> local time."

Two things fixed while in here:

- The countdown was hardcoded `${h}h ${m}m` — English in a five-language
  app, visibly "8h 0m" in Turkish. `getTimeUntilNextPrayer` is replaced by
  `getMinutesUntilNextPrayer`, with formatting done in the screen via
  `time_remaining_hm`.
- Prayer notifications had hardcoded Turkish title and body ("Namaz Vakti
  Yaklaşıyor", "Öğle vaktine 10 dakika kaldı") regardless of the selected
  language. They now go through i18n.

Verified against the live API for Köln, İstanbul, Tehran (+03:30),
Kathmandu (+05:45), New York (−05:00) and Tokyo: the displayed times are
byte-identical to the old non-ISO response, each absolute instant matches
wall clock minus offset, and the next-prayer result is unchanged across
four device timezones.

### Kudüs is listed as being in Palestine

The city carried no country label; at the owner's decision it is now
`PS`, shown as "Kudüs, Filistin". CLDR's own name for `PS` is "Filistin
Bölgeleri" / "Palestinian Territories", overridden in
`store-tools/cities/gen_ts.py` to the short form.

Four keys added to all five locales (338 → 342).

## 2026-12-13

### Pick your city by hand, with no location permission

Prayer times and the qibla direction now work when location access is declined.
This was the most realistic rejection risk in the store review notes: Apple's
reviewers habitually decline permission prompts, and until now that left the
Prayer Times screen with nothing to show.

**New screen, `CitySelectScreen`.** Reachable from the location row on Prayer
Times, from Prayer Times → Settings, and from the "Choose City" button that now
appears whenever either screen hits a denied permission. It lists all 81
provinces of Türkiye and 169 cities worldwide, searchable; the world list is
grouped by country.

**The list ships inside the app** (`src/data/cities.ts`, generated by
`store-tools/cities/` in the zikirmatik repo). Nothing is geocoded at runtime,
so a city can be chosen with no permission *and* no network. Three dead ends
led here:

- `expo-location`'s `geocodeAsync` throws `LocationUnauthorizedException` on
  Android without foreground location permission — useless in exactly the case
  we are solving.
- Aladhan's `timingsByCity` answers "Geocoding is temporarily unavailable" or
  returns placeholder coordinates such as `8.8888888, 7.7777777`.
- Calling Nominatim from a published app is against OSMF's usage policy.

So the coordinates were collected once at build time from Nominatim, with the
OSM attribution already used by the historic-places lists shown at the bottom
of the city list.

**Localisation comes from data, not hand translation.** City names use OSM's
`name:tr` / `name:en` / `name:de` / `name:fr` / `name:ru` tags, fetched in a
single request per city with `namedetails=1`. Country names come from Unicode
CLDR via Node's `Intl.DisplayNames`. Search folds Turkish letters, so "corum"
finds Çorum and "ısparta" finds Isparta, and matches every language's spelling
plus the country name — "cologne", "köln" and "almanya" all find Köln.

**Store changes.** `locationMode: 'auto' | 'manual'` and `manualCityId` were
added to `usePrayerTimesStore`. In manual mode the device location is never
requested. `useDeviceLocation()` switches back and clears the cached coordinate
first — `getCurrentLocation()` kept its AsyncStorage cache forever, so without
that the old position came straight back.

Qibla uses the same chosen city: bearing from the stored coordinate, compass
still from the magnetometer.

Also fixed along the way, in `PrayerSettingsScreen`: the location alerts were
hardcoded English in a five-language app ("Permission Denied", "Location
updated successfully"), and its Refresh button did not actually re-acquire
anything because the store already had a coordinate.

Ten keys added to all five locales (328 → 338, key sets verified identical).

## 2026-12-13

### Background-location keys actually removed from Info.plist (`564080a`)

Found by looking at the real permission dialog in the simulator, which still
promised "mosques and shrines near you" — the claim removed everywhere else in
the previous session. Two separate things were behind it.

**The local `ios/` directory was stale.** `ios/` and `android/` are gitignored
and regenerated by `expo prebuild` (CNG), and the copy on disk predated the
`app.json` edits. EAS runs a fresh prebuild every time, so production was never
affected — but it means a local Xcode build is not evidence of what ships. The
honest check is `rm -rf ios android && npx expo prebuild --no-install`.

**Underneath it was a real bug.** Deleting `NSLocationAlwaysUsageDescription`
and `NSLocationAlwaysAndWhenInUseUsageDescription` from `app.json` does not
remove them: the `expo-location` plugin adds both unconditionally, with the
English default `Allow $(PRODUCT_NAME) to access your location`. The app uses no
background location anywhere, so Apple would have received two Always-location
declarations it cannot justify, one of them untranslated.

Passing `false` instead of a permission string makes the plugin drop the key —
the same mechanism `expo-av`'s `microphonePermission: false` already uses here.
`isIosBackgroundLocationEnabled`, `isAndroidBackgroundLocationEnabled` and
`isAndroidForegroundServiceEnabled` set to `false` alongside it.

Verified by wiping both native directories and regenerating. The shipped iOS
Info.plist now has the corrected Turkish when-in-use string, no Always keys,
ATT and motion strings present, `UIBackgroundModes: [audio]` only, and
`ITSAppUsesNonExemptEncryption: false`. The clean Android manifest also dropped
`FOREGROUND_SERVICE` — stale output as well — and the three blocked permissions
carry `tools:node="remove"`.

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
