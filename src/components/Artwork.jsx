export function Artwork({ type = 'botanical' }) {
  const paths = {
    botanical: 'M150 75Q100 20 20 10M150 75Q200 20 280 10M150 75Q120 40 150 15Q180 40 150 75M110 45Q65 50 62 18Q100 12 110 45M85 30Q40 35 30 5Q65 0 85 30M190 45Q235 50 238 18Q200 12 190 45M215 30Q260 35 270 5Q235 0 215 30',
    mandap: 'M20 45L150 5L280 45ZM35 45V110M50 45V110M250 45V110M265 45V110M20 110H280M50 50Q100 90 150 50Q200 90 250 50M105 110V85Q150 35 195 85V110',
  };
  return <svg viewBox={type === 'botanical' ? '0 0 300 85' : '0 0 300 120'} className="art" aria-hidden="true">
    <path d={paths[type]} fill="none" stroke="currentColor" strokeWidth="1.5" />
  </svg>;
}

export function Particles({ kind, count }) {
  return Array.from({ length: count }, (_, i) => (
    <i key={i} className={kind} aria-hidden="true" style={{
      left: `${i * 37 % 100}%`, animationDelay: `${kind === 'petal' ? -(i % 9) : i % 8 / 10}s`,
      '--drift': `${i * 23 % 160 - 80}px`,
    }} />
  ));
}

export function CoupleArtwork() {
  return <svg viewBox="0 0 260 210" className="couple" aria-hidden="true">
    <g stroke="#d5b77b" strokeWidth="1.5" fill="none">
      <path d="M20 195V65Q130 -40 240 65V195M29 195V70Q130 -20 231 70V195M40 195H220" />
      <path d="M70 181Q60 120 91 105Q116 110 121 181Z" fill="#8f454a" />
      <path d="M138 181Q135 120 165 105Q193 120 196 181Z" fill="#d3bd8f" />
      <ellipse cx="92" cy="83" rx="21" ry="24" fill="#c49b70" />
      <ellipse cx="165" cy="83" rx="21" ry="24" fill="#c49b70" />
      <path d="M71 82Q64 45 92 55Q116 53 113 82M145 73Q145 46 167 55Q190 56 187 77" fill="#24372c" />
      <path d="M78 112Q93 149 109 112M150 112Q165 149 182 112" stroke="#e4d7b5" strokeWidth="6" />
    </g>
  </svg>;
}

