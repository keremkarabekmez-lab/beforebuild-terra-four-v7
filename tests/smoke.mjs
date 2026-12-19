import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const required = [
  'index.html',
  'BeforeBuild_V68_BACKUP.html',
  'dist/BeforeBuild_Terra_Four_V7.html',
  'Terra_Four_V68.blend',
  'src/rendering/three-engine.js',
  'src/rendering/bootstrap.js',
  'ASSET_LICENSES.md',
  'QA_REPORT.md'
];

for (const path of required) assert.ok(existsSync(path), `Missing ${path}`);

const html = readFileSync('index.html', 'utf8');
assert.match(html, /src="\/src\/rendering\/bootstrap\.js"/);
assert.match(html, /id="view"/);
assert.match(html, /Klasik/);
assert.match(html, /Seçkin/);
assert.match(html, /Elit/);
assert.match(html, /Prestij/);

const engine = readFileSync('src/rendering/three-engine.js', 'utf8');
assert.match(engine, /ACESFilmicToneMapping/);
assert.match(engine, /SRGBColorSpace/);
assert.match(engine, /shadowMap/);
assert.match(engine, /RoomEnvironment/);
assert.match(engine, /Reflector/);
assert.match(engine, /archviz-loading/);

const standalone = readFileSync('dist/BeforeBuild_Terra_Four_V7.html', 'utf8');
assert.match(standalone, /<script type="module">/);
assert.doesNotMatch(standalone, /src="\/assets\//);

console.log('BeforeBuild V7 smoke checks passed');
