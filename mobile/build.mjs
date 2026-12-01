import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { build } from 'esbuild';

const output = new URL('./www/', import.meta.url);
await mkdir(output, { recursive: true });
await copyFile(new URL('../bkop-icon.svg', import.meta.url), new URL('bkop-icon.svg', output));

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const firebaseScript = /<script type="module" src="\.\/firebase-sync\.js(?:\?[^"]*)?"><\/script>/;
if (!firebaseScript.test(html)) throw new Error('The workspace Firebase script tag was not found.');
const mobileHtml = html
  .replace('<html lang="en">', '<html lang="en" class="native-app">')
  .replace('initial-scale=1"', 'initial-scale=1, viewport-fit=cover"')
  .replace(/^<link rel="manifest"[^\n]+\n/m, '')
  .replace(firebaseScript, '<script type="module" src="./app.js"></script>');
await writeFile(new URL('index.html', output), mobileHtml);

await build({
  entryPoints: [new URL('./entry.js', import.meta.url).pathname],
  outfile: new URL('app.js', output).pathname,
  bundle: true,
  format: 'esm',
  target: ['safari15', 'chrome100'],
  nodePaths: [new URL('./node_modules', import.meta.url).pathname]
});
