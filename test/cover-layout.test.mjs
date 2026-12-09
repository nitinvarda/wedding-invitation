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

test('is English-only', async () => {
  const app = await readFile(new URL('../src/App.jsx', import.meta.url), 'utf8');
  const translations = await readFile(new URL('../src/translations.js', import.meta.url), 'utf8');
  const wedding = await readFile(new URL('../src/wedding.js', import.meta.url), 'utf8');
  const css = await readFile(new URL('../src/styles.css', import.meta.url), 'utf8');

  assert.match(app, /const t = \{ \.\.\.translations\.en, \.\.\.wedding\.en \}/);
  assert.doesNotMatch(app, /LanguageSwitch|languageFromPath|setLanguage|\/telugu/);
  assert.doesNotMatch(translations, /"te"/);
  assert.doesNotMatch(wedding, /\bte:/);
  assert.doesNotMatch(css, /lang=te/);
});

test('removes the navbar and uses Dancing Script for the hero names', async () => {
  const app = await readFile(new URL('../src/App.jsx', import.meta.url), 'utf8');
  const css = await readFile(new URL('../src/styles.css', import.meta.url), 'utf8');
  const translations = await readFile(new URL('../src/translations.js', import.meta.url), 'utf8');

  assert.doesNotMatch(app, /<nav>/);
  assert.match(app, /<Names t=\{t\} className="hero-names" \/>/);
  assert.match(css, /@import url\('https:\/\/fonts\.googleapis\.com\/css2\?family=Dancing\+Script/);
  assert.match(css, /\.hero-names\s*\{[^}]*font-family:'Dancing Script',cursive/);
  assert.match(translations, /"wedding": "Wedding invitation"/);
});

test('uses a vertical flex hero for the photo and invitation content', async () => {
  const app = await readFile(new URL('../src/App.jsx', import.meta.url), 'utf8');
  const css = await readFile(new URL('../src/styles.css', import.meta.url), 'utf8');

  assert.doesNotMatch(css, /\.hero\s*\{[^}]*min-height:100svh/);
  assert.match(css, /\.hero-content\s*\{[^}]*display:flex[^}]*flex-direction:column/);
  assert.match(css, /@media \(min-width: 768px\)\s*\{[\s\S]*?\.hero-content h1\s*\{[\s\S]*?margin:12px 0/);
  assert.match(app, /<img className="hero-photo" src=\{weddingPortrait\} alt="Ravali and Akshith in their wedding attire" \/>/);
  assert.match(app, /<div className="hero-content">\s*<Particles kind="petal" count=\{12\} \/>\s*<Artwork \/>/);
  assert.doesNotMatch(app, /<section className="portrait-section"/);
  assert.match(app, /<Particles kind="petal" count=\{12\} \/>/);
  assert.match(css, /\.hero-photo\s*\{[^}]*width:min\(100%,620px\)/);
  assert.match(css, /\.hero-photo\s*\{[^}]*object-fit:cover/);
  assert.match(css, /--green-secondary:#355c4b/);
  assert.match(css, /\.hero-content \.petal\s*\{[^}]*z-index:3[^}]*background:var\(--green-secondary\)/);
  assert.match(css, /\.hero\s*\{[^}]*display:flex[^}]*flex-direction:column/);
  assert.doesNotMatch(css, /grid-template-columns:1fr 1fr/);
  assert.match(css, /\.hero-content\s*\{[^}]*background:#f7f0df/);
  assert.match(css, /\.hero-photo\s*\{[^}]*width:min\(100%,620px\)[^}]*height:auto/);
  assert.match(css, /\.hero-photo\s*\{[^}]*margin:24px auto 0/);
  assert.match(css, /@media \(max-width: 767px\)\s*\{[\s\S]*?\.hero-photo\s*\{[^}]*width:100%/);
  assert.match(css, /@media \(min-width:768px\) and \(max-width:1099px\)\s*\{[\s\S]*?\.hero-photo\s*\{[^}]*width:min\(100%,560px\)/);
});

test('uses contrasting text in the green countdown section', async () => {
  const css = await readFile(new URL('../src/styles.css', import.meta.url), 'utf8');

  assert.match(css, /\.sand\s*\{[^}]*background:var\(--green\)[^}]*color:var\(--ivory\)/);
  assert.match(css, /\.sand \.unit\s*\{[^}]*color:var\(--green\)/);
  assert.match(css, /\.sand \.muted\s*\{[^}]*color:#e5d9bf/);
});

test('gives the closing section its own warm background', async () => {
  const app = await readFile(new URL('../src/App.jsx', import.meta.url), 'utf8');
  const css = await readFile(new URL('../src/styles.css', import.meta.url), 'utf8');

  assert.match(app, /<section className="section farewell">\s*<div className="monogram">\{t\.initials\}<\/div><h2>\{t\.see\}<\/h2>/);
  assert.match(css, /\.farewell\s*\{[^}]*background:#efe5d1/);
});

test('shows Haldi & Sangeeth only on the dedicated sangeeth route', async () => {
  const wedding = await readFile(new URL('../src/wedding.js', import.meta.url), 'utf8');
  const app = await readFile(new URL('../src/App.jsx', import.meta.url), 'utf8');
  const translations = await readFile(new URL('../src/translations.js', import.meta.url), 'utf8');
  const css = await readFile(new URL('../src/styles.css', import.meta.url), 'utf8');

  assert.match(wedding, /venue: 'Lakshmi Kalyana Mandam, Armoor Road, Kanteshwar, Nizamabad\.'/);
  assert.match(wedding, /time: '10:43 AM'/);
  assert.match(wedding, /sangeethDate: '2026-12-16'/);
  assert.match(wedding, /sangeethTime: '10:00 AM & 5:00 PM'/);
  assert.match(wedding, /sangeethVenue: 'SriNidhi Farms, Nadepalle, Telangana[^']*India'/);
  assert.match(translations, /"sangeeth": "Haldi & Sangeeth"/);
  assert.match(app, /const isSangeethRoute = window\.location\.pathname/);
  assert.match(app, /<p className="gold ceremony-time">\{t\.time\}<\/p>/);
  assert.match(app, /\{isSangeethRoute && <div className="event">[\s\S]*?t\.sangeeth[\s\S]*?<\/div>\}/);
  assert.match(app, /<h2>\{t\.sangeeth\}<\/h2>/);
  assert.match(app, /formatDate\(wedding\.sangeethDate, true\)/);
  assert.match(app, /<p className="gold ceremony-time">\{t\.sangeethTime\}<\/p>/);
  assert.match(app, /<p className="muted">\{t\.sangeethVenue\}<\/p>/);
  assert.match(app, /calendarUrl\(t, \{ date: wedding\.sangeethDate, title: t\.sangeeth, venue: t\.sangeethVenue \}\)/);
  assert.match(app, /className=\{`events \$\{isSangeethRoute \? '' : 'single-event'\}`\}[\s\S]*?isSangeethRoute[\s\S]*?t\.ceremony/);
  assert.match(css, /@media \(min-width: 900px\)\s*\{[\s\S]*?\.events\s*\{[\s\S]*?display:flex/);
  assert.match(css, /\.events\.single-event \.event\s*\{[^}]*flex:0 1 calc\(\(100% - 28px\)\/2\)/);
  assert.match(css, /\.events\.single-event\s*\{[^}]*justify-content:center/);
  assert.match(css, /\.event\s*\{[^}]*display:flex[^}]*flex-direction:column/);
  assert.match(css, /\.event \.btn\s*\{[^}]*margin-top:auto/);
});
