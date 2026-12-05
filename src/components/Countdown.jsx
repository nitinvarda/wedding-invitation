import { useEffect, useState } from 'react';
import { wedding } from '../wedding.js';

export default function Countdown({ t }) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  const delta = Math.max(0, Date.parse(wedding.countdown) - now);
  const values = [Math.floor(delta / 86400000), Math.floor(delta / 3600000) % 24,
    Math.floor(delta / 60000) % 60, Math.floor(delta / 1000) % 60];
  return <section className="section sand">
    <div className="eyebrow">{t.forever}</div>
    <h2>{t.count}</h2>
    <div className="countdown">{values.map((value, i) => <div className="unit" key={i}>
      <strong>{String(value).padStart(2, '0')}</strong><small>{t.units[i]}</small>
    </div>)}</div>
    <p className="muted">{t.zone}</p>
  </section>;
}
