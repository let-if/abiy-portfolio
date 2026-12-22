// import { useEffect, useState } from 'react';
// import { api, errMsg } from '../lib/api.js';
// import Form from './Form.jsx';
// import { PROFILE_FIELDS } from './resources.js';
// import { Card } from '../components/ui.jsx';

// export default function ProfileEditor() {
//   const [profile, setProfile] = useState(undefined);
//   const [error, setError] = useState('');
//   useEffect(() => { api.get('/admin/profile').then((p) => setProfile(p || {})).catch((e) => setError(errMsg(e))); }, []);
//   if (error) return <p className="text-red-600">{error}</p>;
//   if (profile === undefined) return <p className="text-slate-500">Loading…</p>;
//   return (
//     <div className="max-w-3xl">
//       <h1 className="mb-6 text-2xl font-bold">Profile</h1>
//       <Card>
//         <Form fields={PROFILE_FIELDS} initial={profile} onSubmit={(payload) => api.put('/admin/profile', payload)} />
//       </Card>
//     </div>
//   );
// }
import { useEffect, useState } from 'react';
import { api, assetUrl, errMsg } from '../lib/api.js';
import Form from './Form.jsx';
import { PROFILE_FIELDS } from './resources.js';
import Tilt from '../components/fx/Tilt.jsx';
import { PageHeader, Panel, Alert, Skeleton } from './AdminUI.jsx';
import { User, Mail, Pin } from '../components/fx/Icons.jsx';

function Preview({ live }) {
  const name = live.fullName || 'Your name';
  const initials = name.split(' ').map((w) => w[0]).slice(0, 2).join('');
  const majors = (typeof live.majors === 'string' ? live.majors.split(',') : live.majors || []).map((s) => s.trim()).filter(Boolean);
  return (
    <div className="xl:sticky xl:top-24">
      <div className="mb-3 font-mono text-[11px] uppercase tracking-widest text-slate-500">live preview</div>
      <Tilt max={7} className="rounded-3xl">
        <div className="relative overflow-hidden rounded-3xl bg-slate-900 p-6 text-center text-white shadow-2xl">
          <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-accent/40 blur-3xl" />
          <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-spark/30 blur-3xl" />
          <div className="relative mx-auto h-32 w-32 rounded-full bg-linear-to-br from-accent via-cyan-400 to-spark p-1">
            <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-slate-900">
              {live.avatarUrl
                ? <img src={assetUrl(live.avatarUrl)} alt="" className="h-full w-full object-cover" />
                : <span className="text-gradient text-3xl font-extrabold">{initials || <User className="h-10 w-10" />}</span>}
            </div>
          </div>
          <h3 className="relative mt-4 text-xl font-extrabold tracking-tight">{name}</h3>
          {live.headline && <p className="relative mt-1 text-sm text-cyan-300">{live.headline}</p>}
          {live.availability && (
            <span className="relative mt-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[10px] uppercase tracking-wider">
              <span className="led h-1.5 w-1.5 rounded-full bg-emerald-400" /> {live.availability}
            </span>
          )}
          {majors.length > 0 && (
            <div className="relative mt-4 flex flex-wrap justify-center gap-1.5">
              {majors.map((m) => <span key={m} className="rounded-md bg-white/10 px-2 py-0.5 text-[11px]">{m}</span>)}
            </div>
          )}
          <div className="relative mt-5 space-y-1.5 text-left text-xs text-slate-300">
            {live.email && <div className="flex items-center gap-2"><Mail className="h-3.5 w-3.5" />{live.email}</div>}
            {live.location && <div className="flex items-center gap-2"><Pin className="h-3.5 w-3.5" />{live.location}</div>}
          </div>
        </div>
      </Tilt>
    </div>
  );
}

export default function ProfileEditor() {
  const [profile, setProfile] = useState(undefined);
  const [live, setLive] = useState({});
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/admin/profile').then((p) => { setProfile(p || {}); setLive(p || {}); }).catch((e) => setError(errMsg(e)));
  }, []);

  if (error) return <Alert>{error}</Alert>;
  if (profile === undefined) return <Skeleton rows={3} className="h-48" />;

  return (
    <div>
      <PageHeader icon={User} title="Profile" subtitle="Your name, photo, bio and contact details shown on the hero, about and contact sections." />
      <div className="grid gap-8 xl:grid-cols-[320px_1fr]">
        <Preview live={live} />
        <Panel className="sm:p-8">
          <Form fields={PROFILE_FIELDS} initial={profile} onChange={setLive}
            onSubmit={(payload) => api.put('/admin/profile', payload)} submitLabel="Save profile" />
        </Panel>
      </div>
    </div>
  );
}
