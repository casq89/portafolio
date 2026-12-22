// Last step of `npm run build`: writes dist/terms.html and dist/privacy.html with their text already in the HTML.
// Caddy serves them at /terms and /privacy (deploy/Caddyfile); the app replaces their content when it loads.
import { readFile, rm, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const bundle = new URL('dist-prerender/', root);
const { pages } = await import(new URL('prerender.js', bundle).href);
const template = await readFile(new URL('dist/index.html', root), 'utf8');

function replace(html, search, replacement) {
  if (!html.includes(search)) throw new Error(`index.html no longer has ${search}`);
  return html.replace(search, () => replacement);
}

for (const { name, title, description, html } of pages) {
  let page = replace(template, '<html lang="es">', '<html lang="en">');
  page = replace(page, '<title>Casq89 Publisher</title>', `<title>${title}</title>\n    <meta name="description" content="${description}" />`);
  page = replace(page, '<div id="root"></div>', `<div id="root">${html}</div>`);
  await writeFile(new URL(`dist/${name}.html`, root), page);
}

await rm(bundle, { recursive: true });
