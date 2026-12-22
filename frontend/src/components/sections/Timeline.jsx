// export default function Timeline({ items }) {
//   return (
//     <ol className="relative space-y-8 border-l-2 border-slate-200 pl-8 dark:border-slate-800">
//       {items.map((it) => (
//         <li key={it.id} className="relative">
//           <span className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-4 border-white bg-accent dark:border-slate-950" />
//           <div className="text-sm text-slate-500">{it.dates}</div>
//           <h3 className="text-lg font-semibold">{it.title}</h3>
//           {it.subtitle && <div className="font-medium text-accent">{it.subtitle}</div>}
//           {it.meta && <div className="text-sm text-slate-500">{it.meta}</div>}
//           {it.description && (
//             <p className="mt-2 whitespace-pre-line text-slate-600 dark:text-slate-400">{it.description}</p>
//           )}
//         </li>
//       ))}
//     </ol>
//   );
// }
import Reveal from '../fx/Reveal.jsx';
import Tilt from '../fx/Tilt.jsx';

// PCB-trace style timeline: alternating cards on desktop, single column on mobile
export default function Timeline({ items, icon: Icon }) {
  return (
    <ol className="relative mx-auto max-w-5xl">
      <span className="absolute left-4 top-0 h-full w-px bg-linear-to-b from-accent via-cyan-400/60 to-transparent md:left-1/2" />
      {items.map((it, i) => {
        const left = i % 2 === 0;
        return (
          <li key={it.id} className="relative mb-12 pl-12 md:grid md:grid-cols-2 md:gap-16 md:pl-0">
            <span className="absolute left-4 top-7 z-10 flex h-5 w-5 -translate-x-1/2 items-center justify-center md:left-1/2">
              <span className={`absolute h-5 w-5 rounded-full bg-accent/40 ${it.live ? 'animate-ping' : ''}`} />
              <span className="relative h-3 w-3 rounded-full bg-accent shadow-[0_0_16px_var(--accent-color)]" />
            </span>
            <Reveal delay={60} className={left ? 'md:col-start-1 md:text-right' : 'md:col-start-2'}>
              <Tilt max={4} className="rounded-2xl">
                <div className="glass rounded-2xl p-6">
                  <div className={`mb-3 flex flex-wrap items-center gap-2 ${left ? 'md:justify-end' : ''}`}>
                    <span className="rounded-md bg-accent/10 px-2.5 py-1 font-mono text-xs text-accent">{it.dates}</span>
                    {it.live && (
                      <span className="flex items-center gap-1.5 rounded-md bg-emerald-500/10 px-2.5 py-1 font-mono text-xs text-emerald-500">
                        <span className="led h-1.5 w-1.5 rounded-full bg-emerald-400" /> Current
                      </span>
                    )}
                  </div>
                  <h3 className="flex items-center gap-2 text-xl font-bold md:[&]:justify-start">
                    {Icon && <Icon className="h-5 w-5 shrink-0 text-accent" />}
                    <span className={left ? 'md:ml-auto' : ''}>{it.title}</span>
                  </h3>
                  {it.subtitle && <div className="mt-1 font-semibold text-accent">{it.subtitle}</div>}
                  {it.meta && <div className="mt-0.5 text-sm text-slate-500">{it.meta}</div>}
                  {it.description && (
                    <p className="mt-3 whitespace-pre-line leading-relaxed text-slate-600 dark:text-slate-400">{it.description}</p>
                  )}
                </div>
              </Tilt>
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}
