import { readFile, writeFile } from 'node:fs/promises';

const manifest = new URL('../package.json', import.meta.url);
const { version } = JSON.parse(await readFile(manifest, 'utf8'));
const output = new URL('../dist/', import.meta.url);
const label = 'v' + version;

await Promise.all([
  writeFile(new URL('version.js', output),
    `export const FRUITY_UI_VERSION = ${JSON.stringify(version)};\nexport const FRUITY_UI_LABEL = ${JSON.stringify(label)};\n`),
  writeFile(new URL('version.d.ts', output),
    `export declare const FRUITY_UI_VERSION: ${JSON.stringify(version)};\nexport declare const FRUITY_UI_LABEL: ${JSON.stringify(label)};\n`),
  writeFile(new URL('styles.d.ts', output), 'export {};\n'),
]);
