# Integration and migration

## Public imports

| Import | Use |
| --- | --- |
| `@kapsaloco/fruityui/styles.css` | Load once before the app stylesheet. CSS layers preserve defaults, overrides, and accessibility rules. |
| `@kapsaloco/fruityui` | Named functions `initFruity`, `bindFruityCopy`, `showFruityToast`, `enhanceSelect`, `bindSaturationValue`, `paintSaturationValue`, and `bindHueKeyboard`. |
| `@kapsaloco/fruityui/version` | `FRUITY_UI_VERSION` is the package version and `FRUITY_UI_LABEL` prefixes it with `v`. |
| `@kapsaloco/fruityui/assets/fruity-file.svg` | Shared illustrative file icon. Import the URL with Vite or resolve it from CSS using the same package path. |

```ts
import fileIconUrl from '@kapsaloco/fruityui/assets/fruity-file.svg';
document.querySelector<HTMLImageElement>('.fr-file-icon')!.src = fileIconUrl;
```

## Migrate a vendored copy

1. Capture the existing appearance and common interaction states for comparison.
2. Install a pinned FruityUI package version. Replace the app's shared CSS link or imports with the public stylesheet entry. Keep app rules in the existing `app` layer where practical.
3. Switch shared helpers to the named exports and retain their existing initialization, disposal, and callback wiring. The initializer binds tabs, dialogs, tooltips, and password visibility. Glass selects and color controls have separate helpers.
4. Read the packaged version in About. Keep the app version sourced separately. Check that icons load in a production build and that native commands, clipboard transport, and file operations still use the app's adapters.
5. Compare against the source app. For apps on early versions, review the sliding tab indicator and preserve any app-specific layout overrides. Remove the old local copy after verifying the integration.

For Tauri custom chrome, keep the app's own drag region, minimize, maximize, close, and permissions wiring. The `data-material` selectors provide CSS treatments. Native Mica, acrylic, or macOS vibrancy depend on the host window configuration.

## Asset provenance

The file icon is the original SVG from FruityHash's MIT-licensed source at commit `ba9acf959b460cc6c9a0aa05cb329600f4e6ee86`, with identical copies in the later apps. The source has no separate asset notice for that SVG. This package preserves the SVG and its originating license. The archived and current examples use it as illustrative artwork.
