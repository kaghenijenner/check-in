# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

### Added

- Automatic browser language detection: visitors are redirected to English or French based on `navigator.languages`.
- Manual language selections are stored locally and take precedence over automatic detection.
- The `<html lang>` attribute now reflects the active locale.
- Full English and French translations across the homepage, navigation, footer, auth pages, and metadata.

### Changed

- The language switcher now uses full navigation for reliable cross-browser locale changes and persists the selected locale via the next-intl middleware.

### Fixed

- Language switching no longer depends on a manual cookie write, which could prevent navigation in Firefox under stricter privacy settings.
