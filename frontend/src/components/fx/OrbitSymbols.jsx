import { useEffect, useRef } from 'react';

const DEFAULT = ['3φ', 'PID', 'Σ', 'Ω', '∇×B', 'V = IR', 'H(s)', 'Δ', 'λ', '50 Hz'];

// Engineering / physics symbols orbiting in pseudo-3D (depth => scale, opacity, z-order).
export default function OrbitSymbols({ symbols = DEFAULT }) {
  const box = useRef(null);
  const refs = useRef([]);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const n = symbols.length;
    let raf = 0, t = 0;

    function place() {
      const R = (box.current?.clientWidth || 400) * 0.47;
      symbols.forEach((_, i) => {
        const el = refs.current[i];
        if (!el) return;
        const a = t + (i / n) * Math.PI * 2;
        const z = Math.sin(a);
        const x = Math.cos(a) * R;
        const y = z * R * 0.32 - Math.cos(a) * R * 0.1;
        const k = (z + 1) / 2;
        el.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${0.72 + 0.34 * k})`;
        el.style.opacity = String(0.35 + 0.65 * k);
        el.style.zIndex = String(Math.round(k * 20));
      });
    }
    function frame() { t += 0.0045; place(); raf = requestAnimationFrame(frame); }

    place();
    if (!reduce) raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [symbols]);

  return (
    <div ref={box} className="pointer-events-none absolute inset-0">
      {symbols.map((s, i) => (
        <span
          key={s}
          ref={(el) => (refs.current[i] = el)}
          className="absolute left-1/2 top-1/2 select-none whitespace-nowrap rounded-xl border border-accent/40 bg-white/80 px-2.5 py-1 font-mono text-xs font-semibold text-accent shadow-lg backdrop-blur dark:bg-slate-900/70"
        >
          {s}
        </span>
      ))}
    </div>
  );
}
