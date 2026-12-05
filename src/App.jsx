import { useEffect, useRef, useState } from 'react';
import { translations } from './translations.js';
import { wedding, weddingDate, calendarUrl } from './wedding.js';
import { Artwork, Particles } from './components/Artwork.jsx';
import Countdown from './components/Countdown.jsx';
import { Lamp, Blessings } from './components/Interactions.jsx';

function LanguageSwitch({ lang, setLang }) {
  return <div className="switch">{['en', 'te'].map(value => (
    <button key={value} onClick={() => setLang(value)} aria-pressed={lang === value}
      className={lang === value ? 'active' : ''}>{value === 'en' ? 'English' : 'తెలుగు'}</button>
  ))}</div>;
}

function Names({ t }) {
  return <h1>{t.bride}<span className="amp">{t.and}</span>{t.groom}</h1>;
}

export default function App() {
  function languageFromPath() {
    return window.location.pathname === '/telugu' ? 'te' : 'en';
  }

  const [lang, setLang] = useState(() => languageFromPath());
  const [opened, setOpened] = useState(false);
  const [opening, setOpening] = useState(false);
  const timer = useRef(null);
  const t = { ...translations[lang], ...wedding[lang] };
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = `${t.bride} ${t.and} ${t.groom} | ${t.invite}`;
  }, [lang, t.bride, t.and, t.groom, t.invite]);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    function syncLanguageFromPath() {
      setLang(languageFromPath());
    }
    window.addEventListener('popstate', syncLanguageFromPath);
    return () => window.removeEventListener('popstate', syncLanguageFromPath);
  }, []);

  function setLanguage(language) {
    if (language === lang) return;
    window.history.pushState({}, '', language === 'te' ? '/telugu' : '/');
    setLang(language);
  }

  function openInvitation() {
    if (opening) return;
    setOpening(true);
    timer.current = setTimeout(() => {
      setOpened(true); setOpening(false); window.scrollTo(0, 0);
    }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 600);
  }
  function replay() {
    setOpened(false); setOpening(false); window.scrollTo(0, 0);
  }

  if (!opened) return <main className={`cover dark ${opening ? 'opening' : ''}`}>
    <div className="cover-content">
      <div className="frame" /><LanguageSwitch lang={lang} setLang={setLanguage} />
      <Particles kind="petal" count={14} /><Artwork />
      <div className="eyebrow">{t.family}</div><p className="gold">{t.invite}</p>
      <Names t={t} /><div className="eyebrow">{weddingDate(lang)}</div>
      <div className="envelope" aria-hidden="true"><div className="flap" /><span className="seal">{t.initials}</span></div>
      <button className="btn" onClick={openInvitation} disabled={opening}>{t.open} ↗</button>
      <p className="muted">{t.tag}</p>
    </div>
    {opening && <div className="invitation-preview" aria-hidden="true" />}
  </main>;

  return <main className="inside">
    <nav><span>{t.initials}</span><LanguageSwitch lang={lang} setLang={setLanguage} /></nav>
    <section className="section hero">
      <Particles kind="petal" count={12} /><Artwork />
      <div className="eyebrow">{t.wedding}</div><Names t={t} />
      <div className="ornament">── ❋ ──</div><p className="muted">{t.hearts}</p>
      <p className="date">{weddingDate(lang)}</p><p className="muted">{t.country}</p>
      <button className="btn" onClick={() => document.getElementById('welcome').scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}>{t.explore} ↓</button>
    </section>
    <Lamp t={t} />
    <Countdown t={t} />
    <section className="section">
      <div className="eyebrow">{t.save}</div><h2>{t.event}</h2>
      <div className="event"><Artwork type="mandap" /><h2>{t.ceremony}</h2>
        <p>{weddingDate(lang, true)}</p><p className="muted">{t.venue}</p>
        <a className="btn outline" href={calendarUrl(t)} target="_blank" rel="noopener noreferrer">＋ {t.calendar}</a>
      </div>
    </section>
    <Blessings t={t} />
    <section className="section">
      <div className="monogram">{t.initials}</div><h2>{t.see}</h2>
      <p className="gold">{t.presence}</p><p className="signature">{t.bride} {t.and} {t.groom}</p>
      <div className="eyebrow">{weddingDate(lang)}</div><div className="ornament">── ❋ ──</div>
      <button className="btn outline" onClick={replay}>↻ {t.replay}</button>
    </section>
  </main>;
}
