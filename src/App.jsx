import { useEffect, useRef, useState } from 'react';
import { translations } from './translations.js';
import { wedding, formatDate, calendarUrl } from './wedding.js';
import { Artwork, Particles } from './components/Artwork.jsx';
import Countdown from './components/Countdown.jsx';
import { Lamp } from './components/Interactions.jsx';
import weddingPortrait from './assets/wedding-portrait.png';

function Names({ t, className = '' }) {
  return <h1 className={className}>{t.bride} & {t.groom}</h1>;
}

export default function App() {
  const [opened, setOpened] = useState(false);
  const [opening, setOpening] = useState(false);
  const timer = useRef(null);
  const isSangeethRoute = window.location.pathname.replace(/\/+$/, '') === '/sangeeth';
  const t = { ...translations.en, ...wedding.en };
  useEffect(() => {
    document.documentElement.lang = 'en';
    document.title = `${t.bride} ${t.and} ${t.groom} | ${t.invite}`;
  }, [t.bride, t.and, t.groom, t.invite]);
  useEffect(() => () => clearTimeout(timer.current), []);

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
      {/* <div className="frame" /> */}
      <Particles kind="petal" count={14} /><Artwork />
      <div className="eyebrow">{t.family}</div><p className="gold">{t.invite}</p>
      <Names t={t} className="hero-names" /><div className="eyebrow">{formatDate(wedding.date)}</div>
      <div className="envelope" aria-hidden="true"><div className="flap" /><span className="seal">{t.initials}</span></div>
      <button className="btn" onClick={openInvitation} disabled={opening}>{t.open} ↗</button>
      <p className="muted">{t.tag}</p>
    </div>
    {opening && <div className="invitation-preview" aria-hidden="true" />}
  </main>;

  return <main className="inside">
    <section className="section hero">
      <div className="hero-content">
        <Particles kind="petal" count={12} />
        <Artwork />
        <div className="eyebrow">{t.wedding}</div><Names t={t} className="hero-names" />
        {/* <div className="ornament">── ❋ ──</div> */}
        <p className="muted">{t.hearts}</p>
        {/* <p className="date">{formatDate(wedding.date)}</p><p className="muted">{t.country}</p>
        <button className="btn" onClick={() => document.getElementById('welcome').scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}>{t.explore} ↓</button> */}
        <img className="hero-photo" src={weddingPortrait} alt="Ravali and Akshith in their wedding attire" />
      </div>
      {/* <div className="hero-photo">
      </div> */}
    </section>
    {/* <Lamp t={t} /> */}
    <Countdown t={t} />
    <section className="section">
      <div className="eyebrow">{t.save}</div><h2>{t.event}</h2>
      <div className={`events ${isSangeethRoute ? '' : 'single-event'}`}>
        {isSangeethRoute && <div className="event"><Artwork type="mandap" /><h2>{t.sangeeth}</h2>
          <p>{formatDate(wedding.sangeethDate, true)}</p><p className="gold ceremony-time">{t.sangeethTime}</p><p className="muted">{t.sangeethVenue}</p>
          <a className="btn outline" href={calendarUrl(t, { date: wedding.sangeethDate, title: t.sangeeth, venue: t.sangeethVenue })} target="_blank" rel="noopener noreferrer">＋ {t.calendar}</a>
        </div>}
        <div className="event"><Artwork type="mandap" /><h2>{t.ceremony}</h2>
          <p>{formatDate(wedding.date, true)}</p><p className="gold ceremony-time">{t.time}</p><p className="muted">{t.venue}</p>
          <a className="btn outline" href={calendarUrl(t)} target="_blank" rel="noopener noreferrer">＋ {t.calendar}</a>
        </div>
      </div>
    </section>
    {/* <Blessings t={t} /> */}
    <section className="section farewell">
      <div className="monogram">{t.initials}</div><h2>{t.see}</h2>
      <p className="gold">{t.presence}</p><p className="signature">{t.bride} {t.and} {t.groom}</p>
      <div className="eyebrow">{formatDate(wedding.date)}</div><div className="ornament">── ❋ ──</div>
      <button className="btn outline" onClick={replay}>↻ {t.replay}</button>
    </section>
  </main>;
}
