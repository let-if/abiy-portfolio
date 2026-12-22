// import SectionShell from '../SectionShell.jsx';
// import { Card } from '../ui.jsx';
// import { assetUrl } from '../../lib/api.js';
// import { fmtDate } from '../../lib/format.js';

// export default function Achievements({ data, section }) {
//   return (
//     <SectionShell section={section}>
//       <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
//         {data.achievements.map((a) => (
//           <Card key={a.id}>
//             {a.imageUrl && <img src={assetUrl(a.imageUrl)} alt="" className="mb-4 h-40 w-full rounded-lg object-cover" />}
//             <div className="text-xs text-slate-500">{[a.issuer, fmtDate(a.date)].filter(Boolean).join(' · ')}</div>
//             <h3 className="mt-1 font-semibold">{a.title}</h3>
//             {a.description && <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{a.description}</p>}
//             {a.url && <a href={a.url} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm text-accent">Learn more →</a>}
//           </Card>
//         ))}
//       </div>
//     </SectionShell>
//   );
// }
import SectionShell from '../SectionShell.jsx';
import Reveal from '../fx/Reveal.jsx';
import Tilt from '../fx/Tilt.jsx';
import { Trophy, ArrowUpRight } from '../fx/Icons.jsx';
import { assetUrl } from '../../lib/api.js';
import { fmtDate } from '../../lib/format.js';

export default function Achievements({ data, section }) {
  return (
    <SectionShell section={section}>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {data.achievements.map((a, i) => (
          <Reveal key={a.id} delay={(i % 3) * 100} className="h-full">
            <Tilt className="h-full rounded-3xl">
              <div className="glass relative h-full overflow-hidden rounded-3xl p-6">
                <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-spark/20 blur-2xl" />
                {a.imageUrl && <img src={assetUrl(a.imageUrl)} alt="" className="mb-5 h-44 w-full rounded-2xl object-cover" />}
                <span className="relative mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-spark to-amber-300 text-slate-900 shadow-lg shadow-spark/30">
                  <Trophy className="h-6 w-6" />
                </span>
                <div className="font-mono text-xs uppercase tracking-widest text-slate-500">
                  {[a.issuer, fmtDate(a.date)].filter(Boolean).join(' · ')}
                </div>
                <h3 className="mt-1.5 text-lg font-bold leading-snug">{a.title}</h3>
                {a.description && <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{a.description}</p>}
                {a.url && (
                  <a href={a.url} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                    Learn more <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
