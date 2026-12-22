// import { useEffect, useState } from 'react';
// import { Link } from 'react-router-dom';
// import { api, errMsg } from '../lib/api.js';
// import { Card } from '../components/ui.jsx';

// const tiles = [
//   ['projects', 'Projects', '/admin/projects'],
//   ['skills', 'Skills', '/admin/skills'],
//   ['experiences', 'Experience', '/admin/experiences'],
//   ['education', 'Education', '/admin/education'],
//   ['achievements', 'Achievements', '/admin/achievements'],
//   ['certifications', 'Certifications', '/admin/certifications'],
//   ['publications', 'Publications', '/admin/publications'],
//   ['messages', 'Messages', '/admin/messages'],
// ];

// export default function Dashboard() {
//   const [d, setD] = useState(null);
//   const [error, setError] = useState('');
//   useEffect(() => { api.get('/admin/dashboard').then(setD).catch((e) => setError(errMsg(e))); }, []);
//   if (error) return <p className="text-red-600">{error}</p>;
//   if (!d) return <p className="text-slate-500">Loading…</p>;
//   return (
//     <div>
//       <h1 className="mb-6 text-2xl font-bold">Dashboard</h1>
//       {d.unreadMessages > 0 && (
//         <Link to="/admin/messages" className="mb-6 block rounded-xl bg-accent/10 p-4 text-accent">
//           You have {d.unreadMessages} unread message{d.unreadMessages > 1 ? 's' : ''} →
//         </Link>
//       )}
//       <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
//         {tiles.map(([k, text, to]) => (
//           <Link key={k} to={to}>
//             <Card className="transition hover:border-accent">
//               <div className="text-3xl font-bold text-accent">{d[k]}</div>
//               <div className="text-sm text-slate-500">{text}</div>
//             </Card>
//           </Link>
//         ))}
//       </div>
//     </div>
//   );
// }
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, errMsg } from '../lib/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import Tilt from '../components/fx/Tilt.jsx';
import Reveal from '../components/fx/Reveal.jsx';
import CountUp from '../components/fx/CountUp.jsx';
import { Alert, Skeleton } from './AdminUI.jsx';
import {
  Folder, Chip, Briefcase, Cap, Trophy, Award, Book, Inbox, Check, Plus, ArrowUpRight, Arrow, Sparkle,
} from '../components/fx/Icons.jsx';

const tiles = [
  ['projects', 'Projects', Folder, '/admin/projects', 'from-sky-500 to-cyan-400'],
  ['skills', 'Skills', Chip, '/admin/skills', 'from-violet-500 to-fuchsia-400'],
  ['experiences', 'Experience', Briefcase, '/admin/experiences', 'from-amber-500 to-orange-400'],
  ['education', 'Education', Cap, '/admin/education', 'from-emerald-500 to-teal-400'],
  ['achievements', 'Achievements', Trophy, '/admin/achievements', 'from-yellow-500 to-amber-300'],
  ['certifications', 'Certifications', Award, '/admin/certifications', 'from-rose-500 to-pink-400'],
  ['publications', 'Publications', Book, '/admin/publications', 'from-indigo-500 to-blue-400'],
  ['messages', 'Messages', Inbox, '/admin/messages', 'from-cyan-500 to-sky-400'],
];

const placeholder = (v) => !v || /^your\b/i.test(v) || /write the full about/i.test(v);

function Ring({ value }) {
  const r = 42, c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 100 100" className="h-28 w-28 -rotate-90">
      <circle cx="50" cy="50" r={r} fill="none" stroke="currentColor" strokeOpacity=".12" strokeWidth="9" />
      <circle cx="50" cy="50" r={r} fill="none" stroke="var(--accent-color)" strokeWidth="9" strokeLinecap="round"
        strokeDasharray={`${(c * value) / 100} ${c}`} style={{ transition: 'stroke-dasharray 1.2s ease', filter: 'drop-shadow(0 0 6px var(--accent-color))' }} />
    </svg>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const [d, setD] = useState(null);
  const [p, setP] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([api.get('/admin/dashboard'), api.get('/admin/profile')])
      .then(([a, b]) => { setD(a); setP(b || {}); })
      .catch((e) => setError(errMsg(e)));
  }, []);

  if (error) return <Alert>{error}</Alert>;
  if (!d) return <Skeleton rows={3} className="h-40" />;

  const hour = new Date().getHours();
  const greet = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  const checks = [
    { ok: !placeholder(p.fullName), label: 'Add the real name', to: '/admin/profile' },
    { ok: !!p.avatarUrl, label: 'Upload a profile photo', to: '/admin/profile' },
    { ok: !placeholder(p.about), label: 'Write the About section', to: '/admin/profile' },
    { ok: !!p.resumeUrl, label: 'Upload the resume (PDF)', to: '/admin/profile' },
    { ok: !!p.email, label: 'Add a contact email', to: '/admin/profile' },
    { ok: d.projects > 0, label: 'Publish a first project', to: '/admin/projects?new=1' },
    { ok: d.skills > 0, label: 'Add skills', to: '/admin/skills?new=1' },
    { ok: d.experiences + d.education > 0, label: 'Add education or experience', to: '/admin/education?new=1' },
  ];
  const done = checks.filter((c) => c.ok).length;
  const score = Math.round((done / checks.length) * 100);

  return (
    <div className="space-y-8">
      <Tilt max={2.5} scale={1.005} className="rounded-3xl">
        <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-accent via-sky-500 to-cyan-400 p-8 text-white shadow-2xl shadow-accent/30 sm:p-10">
          <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-white/15 blur-2xl" />
          <div className="absolute -bottom-16 left-1/3 h-48 w-48 rounded-full bg-spark/30 blur-3xl" />
          <div className="relative">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-white/80">
              <Sparkle className="h-4 w-4" /> control room
            </div>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              {greet}, {user?.name || 'Admin'}
            </h1>
            <p className="mt-2 max-w-xl text-white/85">
              Everything on the public portfolio is managed from here. Changes go live as soon as you save.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/admin/projects?new=1" className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-lg transition hover:-translate-y-0.5">
                <Plus className="h-4 w-4" /> New project
              </Link>
              <a href="/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:bg-white/10">
                View live site <ArrowUpRight className="h-4 w-4" />
              </a>
              {d.unreadMessages > 0 && (
                <Link to="/admin/messages" className="inline-flex items-center gap-2 rounded-xl bg-spark px-5 py-3 text-sm font-bold text-slate-900 shadow-lg transition hover:-translate-y-0.5">
                  <Inbox className="h-4 w-4" /> {d.unreadMessages} unread
                </Link>
              )}
            </div>
          </div>
        </div>
      </Tilt>

      <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
        {tiles.map(([k, text, Ic, to, grad], i) => (
          <Reveal key={k} delay={i * 60}>
            <Link to={to} className="group block">
              <Tilt max={9} className="rounded-3xl">
                <div className="glass relative overflow-hidden rounded-3xl p-5">
                  <div className={`absolute -right-6 -top-6 h-24 w-24 rounded-full bg-linear-to-br ${grad} opacity-20 blur-xl transition group-hover:opacity-40`} />
                  <span className={`relative flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br ${grad} text-white shadow-lg`}>
                    <Ic className="h-5 w-5" />
                  </span>
                  <div className="relative mt-4 text-4xl font-extrabold tracking-tight"><CountUp value={d[k]} /></div>
                  <div className="relative mt-1 flex items-center justify-between text-sm text-slate-500">
                    {text}
                    <Arrow className="h-4 w-4 opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" />
                  </div>
                </div>
              </Tilt>
            </Link>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className="glass rounded-3xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-6">
            <div className="relative">
              <Ring value={score} />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-extrabold">{score}%</span>
              </div>
            </div>
            <div className="min-w-[200px] flex-1">
              <h2 className="text-xl font-extrabold tracking-tight">Portfolio completeness</h2>
              <p className="mt-1 text-slate-500 dark:text-slate-400">
                {done === checks.length
                  ? 'Everything is filled in. The portfolio is ready to share.'
                  : `${checks.length - done} step${checks.length - done > 1 ? 's' : ''} left to make the portfolio look complete.`}
              </p>
            </div>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {checks.map((c) => (
              <Link key={c.label} to={c.to}
                className={`flex items-center gap-3 rounded-xl border p-3 text-sm transition hover:-translate-y-0.5 ${
                  c.ok ? 'border-emerald-500/20 bg-emerald-500/5' : 'border-slate-200 hover:border-accent/50 dark:border-white/10'}`}>
                <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${c.ok ? 'bg-emerald-500 text-white' : 'border border-slate-300 dark:border-white/20'}`}>
                  {c.ok && <Check className="h-3.5 w-3.5" />}
                </span>
                <span className={c.ok ? 'text-slate-500 line-through' : 'font-medium'}>{c.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  );
}
