# Changelog

## [0.3.1](https://github-m134/mngroups/mono-ui/compare/v0.3.0...v0.3.1) (2026-12-03)

### Fixed

* field-sized date pickers and unclipped modal labels ([#8](https://github-m134/mngroups/mono-ui/issues/8)) ([fd5d5ff](https://github-m134/mngroups/mono-ui/commit/fd5d5ff63a7932862f719b3c42eb4f04042602dc))

## 0.3.0 (2026-12-03)

### Added

* Project Tracker look as the default theme ([#7](https://github.com/mngroups/mono-ui/issues/7)) ([00850a0](https://github.com/mngroups/mono-ui/commit/00850a09157cde24dc5d9ad023e580c76cce5d48))

## Unreleased

### Fixed

* `DynamicModal` on desktop: a long body scrolls inside the dialog and `StickyFormFooter surface="modal"` stays pinned at its bottom, instead of the actions falling below the dialog.
* `DatePicker` `disablePast` and `YearPicker` default `maxYear` follow the `UiConfigProvider` `timeZone` (default WITA, unchanged), matching the Calendar "today" marker.
* `DynamicModal`: without pinned chrome the mobile sheet is capped at 92dvh and scrolls, so a long form no longer pushes its buttons off screen.

### Added

* `AppShell` `appearance="modern"`: the desktop sidebar gets rounded right corners, a soft shadow with a faint brand wash, a filled-pill active page and a card-style account footer. The default look is unchanged.
* `UiConfigProvider` takes `timeZone` (`"local"` or an IANA name, default `"Asia/Makassar"`). The Calendar's "today" marker follows it via the new `useConfiguredToday()` hook; `"local"` uses the viewer's browser date.
* `AppShellNavItem.badge` shows a count on a mobile bottom-nav tab (hidden at 0, capped at "9+").
* The desktop sidebar footer shows `user.description` (e.g. a role) under the name, not only in the account menu.
* `AppShell` accepts an optional `headerActions` slot (e.g. a notification bell). It renders in a slim top bar at the top right of the content area, on desktop and mobile. Without it no bar is rendered and the layout is unchanged.

## [0.2.3](https://github.com/mngroups/mono-ui/compare/v0.2.2...v0.2.3) (2026-11-30)

### Fixed

* `DatePicker` `disablePast` and `YearPicker` default `maxYear` follow the `UiConfigProvider` `timeZone` (default WITA, unchanged), matching the Calendar "today" marker.
* layer DropdownMenu above the desktop sidebar ([#6](https://github.com/mngroups/mono-ui/issues/6)) ([35dd24f](https://github.com/mngroups/mono-ui/commit/35dd24f3a9e24df51d2d7cfe67867c4d0ec70bcc))

## [0.2.2](///compare/v0.2.1...v0.2.2) (2026-11-22)


### ⚠ BREAKING CHANGES

* AppShell drops the mobileHeader and mobileHeaderAction
props; the mobile top bar is gone. Apps that put their own Pengaturan
tab in bottomNav should remove it, the shell adds one.

Co-authored-by: Claude Opus 5.5 <noreply@anthropic.com>

### Added

* replace mobile sidebar sheet with bottom nav in AppShell ([#2](undefined/undefined/undefined/issues/2)) b7f5107

## [0.2.1](///compare/v0.2.0...v0.2.1) (2026-11-21)

## 0.2.0 (2026-11-20)
