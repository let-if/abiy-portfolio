import { useRef } from 'react';

const canHover = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// 3D mouse-follow tilt with a moving light glare. Pass rounding via className (e.g. rounded-3xl).
export default function Tilt({ children, max = 8, scale = 1.02, glare = true, className = '', style }) {
  const root = useRef(null);
  const shine = useRef(null);

  function move(e) {
    if (!canHover()) return;
    const el = root.current;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.transition = 'transform .08s ease-out';
    el.style.transform = `perspective(900px) rotateX(${((0.5 - py) * max * 2).toFixed(2)}deg) rotateY(${((px - 0.5) * max * 2).toFixed(2)}deg) scale3d(${scale},${scale},${scale})`;
    if (shine.current) {
      shine.current.style.opacity = '1';
      shine.current.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(255,255,255,.22), transparent 55%)`;
    }
  }

  function leave() {
    const el = root.current;
    el.style.transition = 'transform .6s cubic-bezier(.2,.8,.2,1)';
    el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)';
    if (shine.current) shine.current.style.opacity = '0';
  }

  return (
    <div
      ref={root}
      onMouseMove={move}
      onMouseLeave={leave}
      className={`relative will-change-transform ${className}`}
      style={{ transformStyle: 'preserve-3d', ...style }}
    >
      {children}
      {glare && (
        <div
          ref={shine}
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300"
        />
      )}
    </div>
  );
}
