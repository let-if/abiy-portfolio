// import SectionShell from '../SectionShell.jsx';
// import { Card } from '../ui.jsx';

// export default function Skills({ data, section }) {
//   const groups = data.skills.reduce((acc, s) => {
//     (acc[s.category] ||= []).push(s);
//     return acc;
//   }, {});
//   return (
//     <SectionShell section={section}>
//       <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
//         {Object.entries(groups).map(([cat, items]) => (
//           <Card key={cat}>
//             <h3 className="mb-4 font-semibold">{cat}</h3>
//             <div className="space-y-3">
//               {items.map((s) => (
//                 <div key={s.id}>
//                   <div className="mb-1 flex justify-between text-sm">
//                     <span>{s.name}</span>
//                     <span className="text-slate-500">{s.level}%</span>
//                   </div>
//                   <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800">
//                     <div className="h-2 rounded-full bg-accent" style={{ width: `${s.level}%` }} />
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </Card>
//         ))}
//       </div>
//     </SectionShell>
//   );
// }
import SectionShell from '../SectionShell.jsx';
import Reveal from '../fx/Reveal.jsx';
import Tilt from '../fx/Tilt.jsx';
import Gauge from '../fx/Gauge.jsx';
import { iconFor } from '../fx/Icons.jsx';

const COLORS = ['var(--accent-color)', '#22d3ee', '#f59e0b', '#a78bfa', '#34d399', '#fb7185'];

export default function Skills({ data, section }) {
  const groups = data.skills.reduce((acc, s) => {
    (acc[s.category] ||= []).push(s);
    return acc;
  }, {});

  return (
    <SectionShell section={section}>
      <div className="grid gap-6 md:grid-cols-2">
        {Object.entries(groups).map(([cat, items], gi) => {
          const color = COLORS[gi % COLORS.length];
          const Ic = iconFor(cat);
          const avg = Math.round(items.reduce((a, s) => a + s.level, 0) / items.length);
          return (
            <Reveal key={cat} delay={(gi % 2) * 120} className="h-full">
              <Tilt max={4} className="h-full rounded-3xl">
                <div className="glass relative h-full overflow-hidden rounded-3xl p-6">
                  <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-20 blur-3xl" style={{ background: color }} />
                  <div className="relative mb-6 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl text-white" style={{ background: color }}>
                        <Ic className="h-6 w-6" />
                      </span>
                      <h3 className="text-lg font-bold">{cat}</h3>
                    </div>
                    <span className="font-mono text-xs uppercase tracking-widest text-slate-500">avg {avg}%</span>
                  </div>
                  <div className="relative grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3">
                    {items.map((s) => (
                      <div key={s.id} className="flex flex-col items-center text-center" style={{ color: 'inherit' }}>
                        <Gauge value={s.level} color={color} />
                        <span className="mt-2 text-sm font-medium leading-tight">{s.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Tilt>
            </Reveal>
          );
        })}
      </div>
    </SectionShell>
  );
}
