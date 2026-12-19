import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url);
const htmlPath = new URL('../dist/index.html', import.meta.url);
const html = await readFile(htmlPath, 'utf8');
const files = await readdir(new URL('../dist/assets/', import.meta.url));
const bundle = files.find(file => /^index-.*\.js$/.test(file));

if (!bundle) throw new Error('Production JavaScript bundle is missing');

const javascript = await readFile(new URL(`../dist/assets/${bundle}`, import.meta.url), 'utf8');
const scriptTag = new RegExp(`<script type="module" crossorigin src="/assets/${bundle}"><\\/script>`);
if (!scriptTag.test(html)) throw new Error('Expected production entry script was not found in dist/index.html');

const standalone = html.replace(scriptTag, () => `<script type="module">${javascript}</script>`);
await writeFile(new URL('BeforeBuild_Terra_Four_V7.html', dist), standalone);
console.log(`Created dist/BeforeBuild_Terra_Four_V7.html (${Buffer.byteLength(standalone)} bytes)`);
