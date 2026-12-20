# FruityUI changelog

## 1.3.2

- Renamed the npm package from `@kapsaloco/fruityui` to `fruityui`.
- Refreshed the README with a centered header, status badges, quick links, and showcase screenshots for both GitHub and npm.
- Fixed offline showcase bundling by removing `sideEffects` from `package.json`.

## 1.3.1

- Prepared `@kapsaloco/fruityui` for public release on npm with package metadata (`publishConfig`, `sideEffects`, `keywords`, `homepage`, and `bugs`).
- Removed the dev-only `engines.node` constraint from the published manifest so browser consumers on other Node.js versions do not receive engine warnings.
- Updated installation documentation for npm and added a GitHub Actions release workflow for npm publishing with provenance.

## 1.3.0

- Added attached tabs, a sliding vertical green radio selector, and compact underlined options as opt-in variants.
- Added a centered glass dropdown and a request composer example.
- Added an editable key/value row example with shared green checkboxes, aligned actions, and a compact focus treatment.
- Added examples for an HTTP response viewer and a test request picker, plus an offline HTTP workflow with fixture data.

## 1.2.0

- Established the official standalone FruityUI repository as the source for shared Fruity Suite components, assets, and release history.
- Packaged the library with stable CSS and JavaScript imports, TypeScript declarations, the shared file icon, and a version label for app About screens.
- Built a searchable offline component reference with copyable examples, version archives, and a complete file workflow.
- Added an illustrated Frutiger Aero wallpaper to the showcase and a **Reduce background** setting that restores the original gradient.
- Preserved the green selected state on Aero rows when transparency preferences are unsupported or reduced transparency or higher contrast is requested.

## 1.1.3

- Added the PIN and password visibility toggle to the 1.1.3 initializer, with automatic re-masking when a dialog closes.
- Added `fr-list-row--selectable` with a glossy pressed state and reduced-motion-aware hover lift.
- Added the opt-in `fr-list-row--aero` variant with clearer glass, a lime hover glow, and a green selected edge.
- Added `fr-list-row--green-hover` for standard rows with the same lime hover glow.
- Added `fr-verdict__files` to group file details inside an existing verdict.
- Added interactive examples and integration docs while preserving the previous version entry points and showcase pages.

## 1.1.2

- Added `fr-tabs__list--glass-pill` as an opt-in style for the existing sliding tabs. The classic tab list retains its original appearance.
- Added `fr-segments--green-glass` as an opt-in sliding highlight for two native radio options.
- Added interactive examples for both styles alongside the classic controls and preserved the 1.1.1 and 1.0 showcases.

## 1.1.1

- Added a sliding selection highlight to the existing tab list when using the
  v1.1 initializer. The highlight switches instantly with reduced motion.
  Wrapped tabs and forced-colors mode retain the selected button style.
- Added `fr-dialog--scroll-body` to keep dialog headers and actions in view
  while the body scrolls. It can be combined with `fr-glass-scrollbar`.
- Added a scrolling Help & About example and updated the reuse instructions.

## 1.1.0

- Added glass dropdowns backed by native selects and reusable saturation, value,
  and hue controls.
- Added color swatches and chips, contrast samples, glass scrollbars and
  disclosures, field errors, action notices, status strips, field dividers,
  and destructive button variants.
- Retained the 1.0 foundation and its archived component and file workflow
  showcases.

## 1.0.0

- Introduced the FruityHash foundation with the window shell, glass panels,
  buttons, forms, tabs, dialogs, tooltips, and file workflow components.
