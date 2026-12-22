// import SectionShell from '../SectionShell.jsx';
// import { Card } from '../ui.jsx';

// export default function Publications({ data, section }) {
//   return (
//     <SectionShell section={section}>
//       <div className="space-y-4">
//         {data.publications.map((p) => (
//           <Card key={p.id}>
//             <h3 className="font-semibold">{p.title}</h3>
//             <div className="mt-1 text-sm text-slate-500">
//               {[p.authors, p.venue, p.year].filter(Boolean).join(' · ')}
//             </div>
//             {p.abstract && <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{p.abstract}</p>}
//             {p.url && <a href={p.url} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm text-accent">Read paper →</a>}
//           </Card>
//         ))}
//       </div>
//     </SectionShell>
//   );
// }
import SectionShell from '../SectionShell.jsx';
import Reveal from '../fx/Reveal.jsx';
import { Book, ArrowUpRight } from '../fx/Icons.jsx';

export default function Publications({ data, section }) {
  return (
    <SectionShell section={section}>
      <div className="mx-auto max-w-4xl space-y-4">
        {data.publications.map((p, i) => (
          <Reveal key={p.id} delay={i * 60}>
            <article className="glass group flex gap-5 rounded-2xl p-6 transition hover:-translate-y-1 hover:border-accent/50">
              <div className="hidden font-mono text-2xl font-bold text-accent/50 sm:block">
                [{String(i + 1).padStart(2, '0')}]
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-lg font-bold leading-snug">{p.title}</h3>
                  <Book className="mt-1 h-5 w-5 shrink-0 text-accent" />
                </div>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-500">
                  {p.authors && <span>{p.authors}</span>}
                  {p.venue && <span className="italic">{p.venue}</span>}
                  {p.year && <span className="rounded-md bg-accent/10 px-2 py-0.5 font-mono text-xs text-accent">{p.year}</span>}
                </div>
                {p.abstract && <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{p.abstract}</p>}
                {p.url && (
                  <a href={p.url} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                    Read paper <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
