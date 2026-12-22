import { useEffect, useRef, useState } from 'react';

// Analog-meter style gauge (270° arc, tick marks, animated fill on reveal)
export default function Gauge({ value = 0, color = 'var(--accent-color)', size = 88 }) {
  const ref = useRef(null);
  const [v, setV] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setV(value); io.disconnect(); }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [value]);

  const r = 34;
  const c = 2 * Math.PI * r;
  const arc = c * 0.75;
  const ticks = Array.from({ length: 11 }, (_, i) => {
    const a = ((135 + i * 27) * Math.PI) / 180;
    return [50 + 41 * Math.cos(a), 50 + 41 * Math.sin(a), 50 + 46 * Math.cos(a), 50 + 46 * Math.sin(a)];
  });

  return (
    <svg ref={ref} viewBox="0 0 100 100" width={size} height={size} role="img" aria-label={`${value} percent`}>
      {ticks.map((t, i) => (
        <line key={i} x1={t[0]} y1={t[1]} x2={t[2]} y2={t[3]} stroke="currentColor" strokeOpacity=".28" strokeWidth="1.4" strokeLinecap="round" />
      ))}
      <circle cx="50" cy="50" r={r} fill="none" stroke="currentColor" strokeOpacity=".12" strokeWidth="7"
        strokeLinecap="round" strokeDasharray={`${arc} ${c}`} transform="rotate(135 50 50)" />
      <circle cx="50" cy="50" r={r} fill="none" stroke={color} strokeWidth="7" strokeLinecap="round"
        strokeDasharray={`${(arc * v) / 100} ${c}`} transform="rotate(135 50 50)"
        style={{ transition: 'stroke-dasharray 1.3s cubic-bezier(.2,.8,.2,1)', filter: `drop-shadow(0 0 4px ${color})` }} />
      <text x="50" y="55" textAnchor="middle" fontSize="19" fontWeight="700" fill="currentColor"
        style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' }}>
        {value}
      </text>
    </svg>
  );
}
