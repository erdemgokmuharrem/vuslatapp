# Changelog

## 2026-12-13

### Store-readiness fixes before the first production build (`__HASH__`)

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
