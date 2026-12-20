# FruityUI

[![npm version](https://img.shields.io/npm/v/%40kapsaloco%2Ffruityui)](https://www.npmjs.com/package/@kapsaloco/fruityui)

FruityUI is a Frutiger Aero design system for vanilla HTML, CSS, and TypeScript. It provides glossy controls, glass surfaces, window chrome, and browser-side interactions. This repository owns the shared implementation and release history.

[Browse the live FruityUI showcase](https://kapsaloco.github.io/FruityUI/) to try the components, copy example markup, and explore previous versions.

Run `npm run dev` to preview the showcase locally, or build it and open `dist-showcase/offline/v1.3.0/fruity.html` in a browser. Keep the offline directory together to preserve the workflow and archive links.

## Install

Install from npm:

```sh
npm install @kapsaloco/fruityui
```

Alternatively, install a pinned GitHub tag (`npm install github:kapsaloco/FruityUI#v1.3.1`) or build a local archive in this repository with `npm ci` and `npm pack` (`npm install ../path/to/kapsaloco-fruityui-1.3.1.tgz`). Commit the app's lockfile.

```ts
import '@kapsaloco/fruityui/styles.css';
import './app.css';
import { initFruity } from '@kapsaloco/fruityui';
import { FRUITY_UI_VERSION } from '@kapsaloco/fruityui/version';

const dispose = initFruity();
document.querySelector('[data-fruity-ui-version]')?.replaceChildren(FRUITY_UI_VERSION);
if (import.meta.hot) import.meta.hot.dispose(dispose);
```

```html
<button type="button" class="fr-button fr-button--primary">Continue</button>
<p>FruityUI <span data-fruity-ui-version></span></p>
```

Put app-specific rules in `@layer app` to preserve the shared accessibility overrides. The core is browser-safe and has no runtime dependencies. Vite bundles it into the app, so the installed desktop app works offline. Consumers provide native window controls, file dialogs, and OS effects.

The offline showcase has been verified in Chrome on Windows. The fresh Vite consumer build, native Tauri WebView2, browser WebKit, and macOS native window effects are pending.

See the [integration and migration guide](docs/integration.md), [component contracts](docs/components.md), [changelog](CHANGELOG.md), and [MIT license](LICENSE).

## Develop

Use Node.js 20.19+ on the 20.x line or Node.js 22.12+ and npm. The repo uses Vite for its showcase and TypeScript for runtime output and declarations.

```sh
npm ci
npm run typecheck
npm run build
npm pack --dry-run
```

`npm run build` emits the runtime package files in `dist/` and the offline showcase in `dist-showcase/offline/`. `npm pack` runs the package build through `prepare`. The archive contains runtime CSS, JavaScript, declarations, the public file icon, and license/release notes.

Develop layout and feature behavior in the consuming app. When a component is reusable, update it here, reproduce its markup and interaction states in the showcase, update the changelog, and choose a semantic version based on the change to the public API.
