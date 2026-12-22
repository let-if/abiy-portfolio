// import { useState } from 'react';
// import ThemeToggle from '../ThemeToggle.jsx';

// export default function Navbar({ name, sections }) {
//   const [open, setOpen] = useState(false);
//   const links = sections.filter((s) => s.key !== 'hero');
//   return (
//     <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
//       <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
//         <a href="/#hero" className="font-semibold">{name}</a>
//         <nav className="hidden items-center gap-6 text-sm lg:flex">
//           {links.map((s) => (
//             <a key={s.key} href={`/#${s.key}`} className="text-slate-600 hover:text-accent dark:text-slate-300">
//               {s.title}
//             </a>
//           ))}
//           <ThemeToggle />
//         </nav>
//         <div className="flex items-center gap-2 lg:hidden">
//           <ThemeToggle />
//           <button onClick={() => setOpen(!open)} className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm dark:border-slate-700">
//             {open ? '✕' : '☰'}
//           </button>
//         </div>
//       </div>
//       {open && (
//         <nav className="flex flex-col gap-1 border-t border-slate-200 px-6 py-3 lg:hidden dark:border-slate-800">
//           {links.map((s) => (
//             <a key={s.key} href={`/#${s.key}`} onClick={() => setOpen(false)} className="py-2 text-sm">
//               {s.title}
//             </a>
//           ))}
//         </nav>
//       )}
//     </header>
//   );
// }
import { useEffect, useRef, useState } from 'react';
import ThemeToggle from '../ThemeToggle.jsx';
import { Bolt } from '../fx/Icons.jsx';

export default function Navbar({ name, sections }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const bar = useRef(null);
  const links = sections.filter((s) => s.key !== 'hero');
  const keys = sections.map((s) => s.key).join(',');

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' }
    );
    keys.split(',').forEach((k) => {
      const el = document.getElementById(k);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [keys]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || open ? 'glass' : 'bg-transparent'}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <a href="/#hero" className="flex items-center gap-2.5 font-bold tracking-tight">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-accent to-cyan-400 text-white shadow-lg shadow-accent/30">
            <Bolt className="h-5 w-5" />
          </span>
          <span className="hidden sm:block">{name}</span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((s) => (
            <a key={s.key} href={`/#${s.key}`}
              className={`relative rounded-lg px-3 py-2 text-sm font-medium transition ${
                active === s.key ? 'text-accent' : 'text-slate-600 hover:text-accent dark:text-slate-300'
              }`}>
              {s.title}
              {active === s.key && <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded bg-accent" />}
            </a>
          ))}
          <div className="ml-3"><ThemeToggle /></div>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button onClick={() => setOpen(!open)} aria-label="Menu"
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm dark:border-slate-700">
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-slate-200/60 px-6 pb-4 pt-2 lg:hidden dark:border-white/10">
          {links.map((s) => (
            <a key={s.key} href={`/#${s.key}`} onClick={() => setOpen(false)}
              className={`rounded-lg px-3 py-2.5 text-sm font-medium ${active === s.key ? 'bg-accent/10 text-accent' : ''}`}>
              {s.title}
            </a>
          ))}
        </nav>
      )}

      <div ref={bar} className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-linear-to-r from-accent via-cyan-400 to-spark"
        style={{ transform: 'scaleX(0)' }} />
    </header>
  );
}
