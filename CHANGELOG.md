# Changelog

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
