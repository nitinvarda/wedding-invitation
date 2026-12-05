import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

test('keeps the invitation cover within a short desktop viewport', async () => {
  const css = await readFile(new URL('../src/styles.css', import.meta.url), 'utf8');

  assert.match(
    css,
    /@media \(min-width: 640px\) and \(max-height: 900px\)\s*\{[\s\S]*?\.cover\s*\{[\s\S]*?min-height:100svh[\s\S]*?height:100svh/,
  );
  assert.match(css, /@media \(min-width: 640px\) and \(max-height: 900px\)[\s\S]*?\.envelope\s*\{[\s\S]*?margin:16px auto/);
});

test('uses a full-screen paper zoom as a seamless bridge into the invitation', async () => {
  const app = await readFile(new URL('../src/App.jsx', import.meta.url), 'utf8');
  const css = await readFile(new URL('../src/styles.css', import.meta.url), 'utf8');

  assert.match(app, /opening && <div className="invitation-preview"/);
  assert.match(app, /window\.matchMedia\('\(prefers-reduced-motion: reduce\)'\)\.matches \? 0 : \d+\);/);
  assert.match(css, /\.invitation-preview\s*\{[\s\S]*?will-change:transform,opacity/);
  assert.match(css, /@keyframes revealInvitation[\s\S]*?transform:translate\(-50%,-50%\) scale\(7\)/);
  assert.match(css, /\.invitation-preview\s*\{[\s\S]*?animation:revealInvitation/);
  assert.match(css, /\.inside\s*\{[\s\S]*?animation:insideReveal/);
  assert.doesNotMatch(app, /preview-(eyebrow|names|date)/);
});

test('uses /telugu for Telugu and / for English', async () => {
  const app = await readFile(new URL('../src/App.jsx', import.meta.url), 'utf8');
  const netlify = await readFile(new URL('../netlify.toml', import.meta.url), 'utf8');

  assert.match(app, /function languageFromPath\(\)[\s\S]*?window\.location\.pathname === '\/telugu' \? 'te' : 'en'/);
  assert.match(app, /window\.history\.pushState\(\{\}, '', language === 'te' \? '\/telugu' : '\/'\)/);
  assert.match(app, /window\.addEventListener\('popstate', syncLanguageFromPath\)/);
  assert.match(netlify, /\[\[redirects\]\]\s*from = "\/\*"\s*to = "\/index\.html"\s*status = 200/);
});
