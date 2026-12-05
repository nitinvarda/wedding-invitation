import { useEffect, useRef, useState } from 'react';
import { CoupleArtwork, Particles } from './Artwork.jsx';

export function Lamp({ t }) {
  const [lit, setLit] = useState(false);
  return <section className="section" id="welcome">
    <div className="eyebrow">{t.start}</div><h2>{t.ganesha}</h2>
    <button className={`lamp ${lit ? 'lit' : ''}`} onClick={() => setLit(true)} aria-label={t.light}>
      <span className="flame" />
      <svg viewBox="0 0 130 125" width="130" aria-hidden="true">
        <path d="M17 47Q65 60 113 47Q100 80 65 77Q30 80 17 47Z M60 75H70L73 105H57Z" fill="#b28b46" />
        <ellipse cx="65" cy="47" rx="48" ry="8" fill="#d5b36c" />
        <ellipse cx="65" cy="110" rx="33" ry="7" fill="#b28b46" />
      </svg>
    </button>
    <p className="muted" aria-live="polite">{lit ? t.lit : t.light}</p>
    <p className="reading">{t.welcome}</p><div className="ornament">❋</div>
  </section>;
}

export function Blessings({ t }) {
  const [blessed, setBlessed] = useState(false);
  const [burst, setBurst] = useState(0);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  function shower() {
    clearTimeout(timer.current);
    setBlessed(true);
    setBurst(value => value + 1);
    timer.current = setTimeout(() => setBurst(0), 3200);
  }
  return <section className="section dark bless">
    <div className="eyebrow">{t.from}</div><h2>{t.bless}</h2>
    <p className="muted">{t.showerText}</p><CoupleArtwork />
    <div><button className="btn" onClick={shower}>✦ {t.shower}</button></div>
    <p className="gold" aria-live="polite">{blessed ? t.thanks : '\u00a0'}</p>
    {burst > 0 && <div key={burst} className="burst"><Particles kind="rice" count={80} /></div>}
  </section>;
}
