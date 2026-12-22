// import { NavLink, Outlet, useNavigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext.jsx';
// import { RESOURCES } from './resources.js';
// import ThemeToggle from '../components/ThemeToggle.jsx';

// const nav = [
//   ['/admin', 'Dashboard', true],
//   ['/admin/profile', 'Profile'],
//   ['/admin/sections', 'Page sections'],
//   ...Object.entries(RESOURCES).map(([k, r]) => [`/admin/${k}`, r.label]),
//   ['/admin/messages', 'Messages'],
//   ['/admin/media', 'Media'],
//   ['/admin/settings', 'Settings'],
// ];

// export default function AdminLayout() {
//   const { user, logout } = useAuth();
//   const go = useNavigate();
//   const out = async () => { await logout(); go('/admin/login'); };

//   return (
//     <div className="min-h-screen md:grid md:grid-cols-[230px_1fr]">
//       <aside className="hidden border-r border-slate-200 p-4 md:block dark:border-slate-800">
//         <div className="mb-6 px-2 font-bold">Portfolio Admin</div>
//         <nav className="space-y-1">
//           {nav.map(([to, text, end]) => (
//             <NavLink key={to} to={to} end={end}
//               className={({ isActive }) =>
//                 `block rounded-lg px-3 py-2 text-sm ${isActive ? 'bg-accent text-white' : 'hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
//               {text}
//             </NavLink>
//           ))}
//         </nav>
//       </aside>
//       <div className="min-w-0">
//         <header className="flex items-center justify-between gap-3 border-b border-slate-200 px-6 py-3 dark:border-slate-800">
//           <select className="rounded-lg border border-slate-300 bg-transparent p-2 text-sm md:hidden dark:border-slate-700"
//             onChange={(e) => go(e.target.value)} defaultValue="">
//             <option value="" disabled>Menu…</option>
//             {nav.map(([to, text]) => <option key={to} value={to}>{text}</option>)}
//           </select>
//           <span className="hidden text-sm text-slate-500 md:block">{user?.email}</span>
//           <div className="flex items-center gap-3">
//             <a href="/" target="_blank" rel="noreferrer" className="text-sm text-accent">View site ↗</a>
//             <ThemeToggle />
//             <button onClick={out} className="text-sm text-slate-500 hover:text-red-600">Log out</button>
//           </div>
//         </header>
//         <main className="p-6"><Outlet /></main>
//       </div>
//     </div>
//   );
// }
import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { api } from '../lib/api.js';
import { RESOURCES } from './resources.js';
import { resourceIcon } from './AdminUI.jsx';
import ThemeToggle from '../components/ThemeToggle.jsx';
import { Bolt, Dashboard, User, Layers, Inbox, Image, Gear, Menu, X, LogOut, ArrowUpRight } from '../components/fx/Icons.jsx';

const res = (k) => ({ to: `/admin/${k}`, label: RESOURCES[k].label, icon: resourceIcon(k) });

const groups = [
  { title: 'Overview', items: [{ to: '/admin', label: 'Dashboard', icon: Dashboard, end: true }] },
  {
    title: 'Site',
    items: [
      { to: '/admin/profile', label: 'Profile', icon: User },
      { to: '/admin/sections', label: 'Page sections', icon: Layers },
      res('stats'),
      res('social-links'),
    ],
  },
  { title: 'Content', items: ['projects', 'skills', 'experiences', 'education', 'achievements', 'certifications', 'publications'].map(res) },
  {
    title: 'Inbox & files',
    items: [
      { to: '/admin/messages', label: 'Messages', icon: Inbox, badge: true },
      { to: '/admin/media', label: 'Media library', icon: Image },
    ],
  },
  { title: 'System', items: [{ to: '/admin/settings', label: 'Settings', icon: Gear }] },
];
const flat = groups.flatMap((g) => g.items);

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const go = useNavigate();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    try { if (!localStorage.getItem('theme')) document.documentElement.classList.add('dark'); } catch {}
    api.get('/public/portfolio').then((d) => {
      const a = d.settings?.site?.accent;
      if (a) document.documentElement.style.setProperty('--accent-color', a);
    }).catch(() => {});
  }, []);

  useEffect(() => {
    setOpen(false);
    api.get('/admin/dashboard').then((d) => setUnread(d.unreadMessages || 0)).catch(() => {});
  }, [pathname]);

  const out = async () => { await logout(); go('/admin/login'); };
  const current = flat.find((i) => i.to === pathname)?.label || 'Admin';
  const initial = (user?.name || user?.email || 'A')[0].toUpperCase();

  return (
    <div className="relative isolate min-h-screen bg-slate-50 text-slate-800 dark:bg-[#050816] dark:text-slate-200">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="grid-bg absolute inset-0 opacity-50" />
        <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-accent/15 blur-[120px]" />
        <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-spark/10 blur-[120px]" />
      </div>

      {open && <div className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-sm lg:hidden" onClick={() => setOpen(false)} />}

      <aside className={`glass fixed inset-y-0 left-0 z-50 flex w-64 flex-col transition-transform duration-300 lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200/60 px-5 dark:border-white/10">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-accent to-cyan-400 text-white shadow-lg shadow-accent/30">
              <Bolt className="h-5 w-5" />
            </span>
            <div className="leading-tight">
              <div className="font-extrabold tracking-tight">Control Panel</div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-slate-500">portfolio admin</div>
            </div>
          </div>
          <button className="lg:hidden" onClick={() => setOpen(false)} aria-label="Close menu"><X className="h-5 w-5" /></button>
        </div>

        <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
          {groups.map((g) => (
            <div key={g.title}>
              <div className="mb-2 px-3 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">{g.title}</div>
              <div className="space-y-1">
                {g.items.map(({ to, label, icon: Ic, end, badge }) => (
                  <NavLink key={to} to={to} end={end}
                    className={({ isActive }) =>
                      `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                        isActive
                          ? 'bg-linear-to-r from-accent to-cyan-500 text-white shadow-lg shadow-accent/30'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-accent dark:text-slate-300 dark:hover:bg-white/5'
                      }`}>
                    <Ic className="h-[18px] w-[18px]" />
                    <span className="flex-1">{label}</span>
                    {badge && unread > 0 && (
                      <span className="rounded-full bg-spark px-2 py-0.5 text-[10px] font-bold text-slate-900">{unread}</span>
                    )}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="shrink-0 border-t border-slate-200/60 p-3 dark:border-white/10">
          <div className="flex items-center gap-3 rounded-xl p-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-br from-accent to-spark font-bold text-white">{initial}</span>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-semibold">{user?.name || 'Admin'}</div>
              <div className="truncate text-xs text-slate-500">{user?.email}</div>
            </div>
            <button onClick={out} title="Log out" aria-label="Log out"
              className="rounded-lg p-2 text-slate-500 transition hover:bg-red-500/10 hover:text-red-500">
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="glass sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-x-0 border-t-0 px-4 sm:px-8">
          <div className="flex items-center gap-3">
            <button className="rounded-lg border border-slate-300 p-2 lg:hidden dark:border-white/15" onClick={() => setOpen(true)} aria-label="Open menu">
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-slate-400">admin /</div>
              <div className="-mt-0.5 font-bold">{current}</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a href="/" target="_blank" rel="noreferrer" className="btn-outline !px-4 !py-2 text-sm">
              View site <ArrowUpRight className="h-4 w-4" />
            </a>
            <ThemeToggle />
          </div>
        </header>

        <main className="p-4 sm:p-8">
          <div key={pathname} className="rise"><Outlet /></div>
        </main>
      </div>
    </div>
  );
}
