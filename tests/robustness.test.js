const assert = require('node:assert/strict');
const fs = require('node:fs');
const cp = require('node:child_process');
const root = __dirname + '/..';

for (const file of ['src/app.js', 'src/main.js', 'src/m3u-worker.js']) {
  cp.execFileSync(process.execPath, ['--check', root + '/' + file]);
}

const app = fs.readFileSync(root + '/src/app.js', 'utf8');
const main = fs.readFileSync(root + '/src/main.js', 'utf8');
const worker = fs.readFileSync(root + '/src/m3u-worker.js', 'utf8');
const html = fs.readFileSync(root + '/src/index.html', 'utf8');

assert.match(worker, /EXTINF/);
assert.match(worker, /postMessage\(\{type:'done'/);
assert.match(app, /new Worker\('m3u-worker\.js'\)/);
assert.match(app, /slice\(0,300\)/);
assert.match(app, /watchdogTimer/);
assert.match(app, /fallbackMode/);
assert.match(main, /safeStorage\.encryptString/);
assert.match(main, /safeStorage\.decryptString/);
assert.match(main, /vision4k-settings\.backup\.json/);

for (const id of ['homeAddXtream', 'xtreamForm', 'xName', 'xServer', 'xUser', 'xPass', 'saveSource']) {
  assert.ok(html.includes(`id="${id}"`), `HTML should contain #${id}`);
}
assert.match(app, /function openDialog\(kind='m3u'\)/);
assert.match(app, /\$\('#accountAdd'\)\.onclick=\(\)=>openDialog\('xtream'\)/);
assert.match(app, /\$\('#homeAddXtream'\)\.onclick=\(\)=>openDialog\('xtream'\)/);
assert.match(app, /loadSource\(state\.sources\.length-1,'home'\)/);
assert.doesNotMatch(app, /\$\('#heroAdd'\)\.onclick/);
assert.doesNotMatch(app, /\$\('#homeReload'\)\.onclick/);

console.log('Robustesse : syntaxe, worker, navigation, formulaire Xtream et stockage chiffré OK');
