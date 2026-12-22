// import { useEffect, useState } from 'react';
// import { api, errMsg } from '../lib/api.js';
// import { Button, Card, inputCls } from '../components/ui.jsx';

// export default function SettingsPage() {
//   const [site, setSite] = useState({ title: '', tagline: '', footerText: '', accent: '#6366f1' });
//   const [siteMsg, setSiteMsg] = useState('');
//   const [pw, setPw] = useState({ currentPassword: '', newPassword: '' });
//   const [pwMsg, setPwMsg] = useState('');

//   useEffect(() => {
//     api.get('/admin/settings').then((s) => s.site && setSite((d) => ({ ...d, ...s.site }))).catch(() => {});
//   }, []);

//   async function saveSite(e) {
//     e.preventDefault();
//     try { await api.put('/admin/settings/site', { value: site }); setSiteMsg('Saved ✓'); }
//     catch (err) { setSiteMsg(errMsg(err)); }
//   }
//   async function savePw(e) {
//     e.preventDefault();
//     try { await api.post('/auth/change-password', pw); setPwMsg('Password changed ✓'); setPw({ currentPassword: '', newPassword: '' }); }
//     catch (err) { setPwMsg(errMsg(err)); }
//   }

//   return (
//     <div className="max-w-2xl space-y-8">
//       <h1 className="text-2xl font-bold">Settings</h1>

//       <Card>
//         <h2 className="mb-4 font-semibold">Site</h2>
//         <form onSubmit={saveSite} className="space-y-4">
//           <div>
//             <label className="mb-1 block text-sm">Browser tab title</label>
//             <input className={inputCls} value={site.title} onChange={(e) => setSite({ ...site, title: e.target.value })} />
//           </div>
//           <div>
//             <label className="mb-1 block text-sm">Tagline (shown when the short bio is empty)</label>
//             <input className={inputCls} value={site.tagline} onChange={(e) => setSite({ ...site, tagline: e.target.value })} />
//           </div>
//           <div>
//             <label className="mb-1 block text-sm">Footer text</label>
//             <input className={inputCls} value={site.footerText} onChange={(e) => setSite({ ...site, footerText: e.target.value })} />
//           </div>
//           <div>
//             <label className="mb-1 block text-sm">Accent color</label>
//             <input type="color" value={site.accent} onChange={(e) => setSite({ ...site, accent: e.target.value })} className="h-10 w-20 rounded" />
//           </div>
//           <div className="flex items-center gap-3">
//             <Button type="submit">Save</Button>
//             <span className="text-sm text-slate-500">{siteMsg}</span>
//           </div>
//         </form>
//       </Card>

//       <Card>
//         <h2 className="mb-4 font-semibold">Change password</h2>
//         <form onSubmit={savePw} className="space-y-4">
//           <input className={inputCls} type="password" placeholder="Current password" required value={pw.currentPassword}
//             onChange={(e) => setPw({ ...pw, currentPassword: e.target.value })} />
//           <input className={inputCls} type="password" placeholder="New password (min 8 characters)" required minLength={8} value={pw.newPassword}
//             onChange={(e) => setPw({ ...pw, newPassword: e.target.value })} />
//           <div className="flex items-center gap-3">
//             <Button type="submit">Update password</Button>
//             <span className="text-sm text-slate-500">{pwMsg}</span>
//           </div>
//         </form>
//       </Card>
//     </div>
//   );
// }
import { useEffect, useState } from 'react';
import { api, errMsg } from '../lib/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { PageHeader, Panel, Alert } from './AdminUI.jsx';
import { Gear, Palette, Lock, Eye, EyeOff, Globe, Bolt } from '../components/fx/Icons.jsx';

const PRESETS = ['#0284c7', '#6366f1', '#10b981', '#f59e0b', '#ef4444', '#a855f7', '#06b6d4', '#ec4899'];

function strength(p) {
  let s = 0;
  if (p.length >= 8) s++;
  if (p.length >= 12) s++;
  if (/[A-Z]/.test(p) && /[a-z]/.test(p)) s++;
  if (/\d/.test(p)) s++;
  if (/[^A-Za-z0-9]/.test(p)) s++;
  return s;
}

export default function SettingsPage() {
  const { user } = useAuth();
  const [site, setSite] = useState({ title: '', tagline: '', footerText: '', accent: '#0284c7' });
  const [siteMsg, setSiteMsg] = useState(null);
  const [pw, setPw] = useState({ currentPassword: '', newPassword: '', confirm: '' });
  const [show, setShow] = useState(false);
  const [pwMsg, setPwMsg] = useState(null);

  useEffect(() => {
    api.get('/admin/settings').then((s) => s.site && setSite((d) => ({ ...d, ...s.site }))).catch(() => {});
  }, []);

  async function saveSite(e) {
    e.preventDefault();
    try {
      await api.put('/admin/settings/site', { value: site });
      document.documentElement.style.setProperty('--accent-color', site.accent);
      setSiteMsg({ type: 'success', text: 'Site settings saved. The public site updates immediately.' });
    } catch (err) { setSiteMsg({ type: 'error', text: errMsg(err) }); }
  }

  async function savePw(e) {
    e.preventDefault();
    if (pw.newPassword !== pw.confirm) { setPwMsg({ type: 'error', text: 'The new passwords do not match.' }); return; }
    try {
      await api.post('/auth/change-password', { currentPassword: pw.currentPassword, newPassword: pw.newPassword });
      setPw({ currentPassword: '', newPassword: '', confirm: '' });
      setPwMsg({ type: 'success', text: 'Password updated.' });
    } catch (err) { setPwMsg({ type: 'error', text: errMsg(err) }); }
  }

  const sc = strength(pw.newPassword);
  const labels = ['Too short', 'Weak', 'Fair', 'Good', 'Strong', 'Excellent'];
  const bar = ['bg-slate-300', 'bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-emerald-500', 'bg-emerald-400'];
  const lbl = 'mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500';

  return (
    <div>
      <PageHeader icon={Gear} title="Settings" subtitle="Branding for the public site and security for your admin account." />
      <div className="grid gap-8 xl:grid-cols-2">
        <Panel className="sm:p-8">
          <h2 className="mb-6 flex items-center gap-2 text-lg font-extrabold"><Palette className="h-5 w-5 text-accent" /> Site appearance</h2>
          <form onSubmit={saveSite} className="space-y-5">
            <div>
              <label className={lbl}>Browser tab title</label>
              <input className="field" value={site.title} onChange={(e) => setSite({ ...site, title: e.target.value })} />
            </div>
            <div>
              <label className={lbl}>Tagline (shown when the short bio is empty)</label>
              <input className="field" value={site.tagline} onChange={(e) => setSite({ ...site, tagline: e.target.value })} />
            </div>
            <div>
              <label className={lbl}>Footer text</label>
              <input className="field" value={site.footerText} onChange={(e) => setSite({ ...site, footerText: e.target.value })} />
            </div>
            <div>
              <label className={lbl}>Accent colour</label>
              <div className="flex flex-wrap items-center gap-2">
                {PRESETS.map((c) => (
                  <button key={c} type="button" aria-label={c} onClick={() => setSite({ ...site, accent: c })}
                    className={`h-9 w-9 rounded-full border-2 transition hover:scale-110 ${site.accent.toLowerCase() === c ? 'border-slate-900 ring-2 ring-offset-2 dark:border-white dark:ring-offset-slate-900' : 'border-transparent'}`}
                    style={{ background: c, '--tw-ring-color': c }} />
                ))}
                <input type="color" value={site.accent} onChange={(e) => setSite({ ...site, accent: e.target.value })}
                  className="h-9 w-12 cursor-pointer rounded-lg border border-slate-300 bg-transparent dark:border-white/20" aria-label="Custom colour" />
              </div>
            </div>

            <div style={{ '--accent-color': site.accent }} className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 p-5 text-white dark:border-white/10">
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-accent/40 blur-3xl" />
              <div className="relative">
                <div className="font-mono text-[10px] uppercase tracking-widest text-slate-400">preview</div>
                <div className="text-gradient mt-1 text-2xl font-extrabold">{site.title || 'Your Portfolio'}</div>
                <div className="mt-1 text-sm text-slate-300">{site.tagline || 'Your tagline appears here'}</div>
                <div className="mt-4 flex items-center gap-3">
                  <span className="btn-glow !px-4 !py-2 text-sm"><Bolt className="h-4 w-4" /> Button</span>
                  <span className="rounded-full bg-accent/20 px-3 py-1 font-mono text-xs text-accent">accent</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button type="submit" className="btn-glow">Save appearance</button>
              <a href="/" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-sm text-accent"><Globe className="h-4 w-4" /> Open site</a>
            </div>
            {siteMsg && <Alert type={siteMsg.type}>{siteMsg.text}</Alert>}
          </form>
        </Panel>

        <div className="space-y-8">
          <Panel className="sm:p-8">
            <h2 className="mb-6 flex items-center gap-2 text-lg font-extrabold"><Lock className="h-5 w-5 text-accent" /> Change password</h2>
            <form onSubmit={savePw} className="space-y-5">
              <div>
                <label className={lbl}>Current password</label>
                <input className="field" type={show ? 'text' : 'password'} required value={pw.currentPassword}
                  onChange={(e) => setPw({ ...pw, currentPassword: e.target.value })} autoComplete="current-password" />
              </div>
              <div>
                <label className={lbl}>New password</label>
                <div className="relative">
                  <input className="field !pr-12" type={show ? 'text' : 'password'} required minLength={8} value={pw.newPassword}
                    onChange={(e) => setPw({ ...pw, newPassword: e.target.value })} autoComplete="new-password" />
                  <button type="button" onClick={() => setShow(!show)} aria-label="Show or hide password"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-accent">
                    {show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
                {pw.newPassword && (
                  <div className="mt-2">
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <span key={i} className={`h-1.5 flex-1 rounded-full ${i <= sc ? bar[sc] : 'bg-slate-200 dark:bg-white/10'}`} />
                      ))}
                    </div>
                    <div className="mt-1 text-xs text-slate-500">{labels[sc]}</div>
                  </div>
                )}
              </div>
              <div>
                <label className={lbl}>Confirm new password</label>
                <input className="field" type={show ? 'text' : 'password'} required value={pw.confirm}
                  onChange={(e) => setPw({ ...pw, confirm: e.target.value })} autoComplete="new-password" />
              </div>
              <button type="submit" className="btn-glow">Update password</button>
              {pwMsg && <Alert type={pwMsg.type}>{pwMsg.text}</Alert>}
            </form>
          </Panel>

          <Panel>
            <div className="mb-3 font-mono text-[11px] uppercase tracking-widest text-slate-500">signed in as</div>
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-linear-to-br from-accent to-spark text-lg font-bold text-white">
                {(user?.name || user?.email || 'A')[0].toUpperCase()}
              </span>
              <div className="min-w-0">
                <div className="truncate font-bold">{user?.name}</div>
                <div className="truncate text-sm text-slate-500">{user?.email}</div>
              </div>
              <span className="ml-auto rounded-md bg-accent/10 px-2.5 py-1 font-mono text-xs text-accent">{user?.role}</span>
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}
