# Changelog

## 0.4.2 (2026-12-16)

### Fixed

* top bar behind the sidebar corner and tooltips above the sidebar ([#20](https://github.com/mngroups/mono-ui/issues/20)) ([76cc181](https://github.com/mngroups/mono-ui/commit/76cc181e156aea4273dd55926defbc5e51def3e8))

## 0.4.1 (2026-12-15)

### Fixed

* prefer white text on brand colored fills ([#19](https://github.com/mngroups/mono-ui/issues/19)) ([d7b2a3c](https://github.com/mngroups/mono-ui/commit/d7b2a3c33d23703af613b0a96e4f012d3b602a69))

## 0.4.0 (2026-12-15)

### Added

* theme colors from one hero color ([#18](https://github.com/mngroups/mono-ui/issues/18)) ([4910415](https://github.com/mngroups/mono-ui/commit/491041582ee932cdad45d0ee722cf2f0f1589738))

## 0.3.8 (2026-12-14)

### Fixed

* mark only the most specific menu page as current ([#17](https://github.com/mngroups/mono-ui/issues/17)) ([c8634bd](https://github.com/mngroups/mono-ui/commit/c8634bd571439a3cf363a61f56dce6ea081440ef))

## 0.3.7 (2026-12-11)

### Added

* thousands separators in FloatingInput ([#16](https://github.com/mngroups/mono-ui/issues/16)) ([7ca526b](https://github.com/mngroups/mono-ui/commit/7ca526b5db864c946e76fbe8e3f948edd15ecdb1))

## 0.3.6 (2026-12-08)

### Fixed

* don't report a destroyed PDF load as a failed file ([#15](https://github.com/mngroups/mono-ui/issues/15)) ([6cba6d4](https://github.com/mngroups/mono-ui/commit/6cba6d465a864582e05aad89dbad506e0b6a5ac5))

## 0.3.5 (2026-12-07)

### Fixed

* keep long floating labels on one line inside the outline ([#14](https://github.com/mngroups/mono-ui/issues/14)) ([40936d6](https://github.com/mngroups/mono-ui/commit/40936d64d0b8537281b7547da851df4762581268))

## 0.3.4 (2026-12-07)

### Fixed

* keep the sidebar collapse toggle on the brand's top row ([#13](https://github.com/mngroups/mono-ui/issues/13)) ([d98e08a](https://github.com/mngroups/mono-ui/commit/d98e08ac97998d183a21b3a3b8446489d541618f))

## 0.3.3 (2026-12-04)

## [0.3.2](https://github.com/mngroups/mono-ui/compare/v0.3.1...v0.3.2) (2026-12-03)

### Fixed

* built-in empty-state icon and a centred multi-select search icon ([#10](https://github.com/mngroups/mono-ui/pull/10)) ([845df90](https://github.com/mngroups/mono-ui/commit/845df90b6c6729b705f4ed4c31b205a50eda39f7))

## [0.3.1](https://github.com/mngroups/mono-ui/compare/v0.3.0...v0.3.1) (2026-12-03)

### Fixed

* field-sized date pickers and unclipped modal labels ([#8](https://github.com/mngroups/mono-ui/pull/8)) ([fd5d5ff](https://github.com/mngroups/mono-ui/commit/fd5d5ff63a7932862f719b3c42eb4f04042602dc))

## [0.3.0](https://github.com/mngroups/mono-ui/compare/v0.2.3...v0.3.0) (2026-12-03)

The Project Tracker look becomes the default theme ([#7](https://github.com/mngroups/mono-ui/pull/7)). Every app that upgrades changes appearance: see **Changed**.

### Changed

* Light mode: the page background is slate-50 with white cards, popovers, sidebar and shell header; borders are slate-200, secondary text slate-600, and `--destructive` is red-600 instead of `red`. Dark mode is unchanged.
* `AppShell` uses `appearance="modern"` by default (rounded sidebar, filled-pill active page, card-style account footer). Pass `appearance="default"` for the previous square sidebar. In the collapsed rail the account shows only the round avatar.
* `Button`: `rounded-xl` and semibold; default height 40px (was 36px), `lg` 44px, `icon` 40px.
* `Badge` / `StatusLabel`: borderless soft pills with stronger fills; `info` is sky.
* `Tabs` / `TabBar`: active label in the foreground colour with a teal underline, idle tabs muted; `line` tabs get a baseline.
* `Table` / `DataTable`: white `rounded-2xl` container, small uppercase muted headers, no column dividers.
* `PageHeader`: larger title (`text-xl`, `md:text-2xl`) and a `text-sm` muted subtitle.
* `MobileDataCard`, `DataNotAvailable`, `ListToolbar` buttons and `Sheet` sit on white cards; `DropdownMenu`, `Select`, `Popover` and `Alert` are rounder.

### Added

* `AppShell` accepts an optional `headerActions` slot (e.g. a notification bell). It renders in a slim top bar at the top right of the content area, on desktop and mobile. Without it no bar is rendered.
* `AppShellNavItem.badge` shows a count on a mobile bottom-nav tab (hidden at 0, capped at "9+").
* The desktop sidebar footer shows `user.description` (e.g. a role) under the name, not only in the account menu.
* `UiConfigProvider` takes `timeZone` (`"local"` or an IANA name, default `"Asia/Makassar"`). The Calendar's "today" marker follows it via the new `useConfiguredToday()` hook; `"local"` uses the viewer's browser date.

### Fixed

* `UiConfigProvider` keeps its defaults when a prop is passed as `undefined`; an undefined `timeZone` used to fall back to the machine's zone.
* `DynamicModal` on desktop: a long body scrolls inside the dialog and `StickyFormFooter surface="modal"` stays pinned at its bottom.
* `DynamicModal`: without pinned chrome the mobile sheet is capped at 92dvh and scrolls, so a long form no longer pushes its buttons off screen.

## [0.2.3](https://github.com/mngroups/mono-ui/compare/v0.2.2...v0.2.3) (2026-11-30)

### Fixed

* `DatePicker` `disablePast` and `YearPicker` default `maxYear` follow the `UiConfigProvider` `timeZone` (default WITA, unchanged), matching the Calendar "today" marker.
* layer DropdownMenu above the desktop sidebar ([#6](https://github.com/mngroups/mono-ui/issues/6)) ([35dd24f](https://github.com/mngroups/mono-ui/commit/35dd24f3a9e24df51d2d7cfe67867c4d0ec70bcc))

## [0.2.2](https://github.com/mngroups/mono-ui/compare/v0.2.1...v0.2.2) (2026-11-22)


### ⚠ BREAKING CHANGES

* AppShell drops the mobileHeader and mobileHeaderAction
props; the mobile top bar is gone. Apps that put their own Pengaturan
tab in bottomNav should remove it, the shell adds one.

Co-authored-by: Claude Opus 5.5 <noreply@anthropic.com>

### Added

* replace mobile sidebar sheet with bottom nav in AppShell ([#2](undefined/undefined/undefined/issues/2)) b7f5107

## [0.2.1](https://github.com/mngroups/mono-ui/compare/v0.2.0...v0.2.1) (2026-11-21)

## 0.2.0 (2026-11-20)
