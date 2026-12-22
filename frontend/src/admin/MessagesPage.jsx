// import { useEffect, useState } from 'react';
// import { api, errMsg } from '../lib/api.js';
// import { Button, Card } from '../components/ui.jsx';

// export default function MessagesPage() {
//   const [items, setItems] = useState([]);
//   const [open, setOpen] = useState(null);
//   const [error, setError] = useState('');

//   useEffect(() => { api.get('/admin/messages').then(setItems).catch((e) => setError(errMsg(e))); }, []);

//   async function setRead(m, read) {
//     try {
//       const upd = await api.patch(`/admin/messages/${m.id}`, { read });
//       setItems((xs) => xs.map((x) => (x.id === m.id ? upd : x)));
//     } catch (e) { setError(errMsg(e)); }
//   }
//   async function view(m) {
//     setOpen(open === m.id ? null : m.id);
//     if (!m.read) setRead(m, true);
//   }
//   async function remove(m) {
//     if (!window.confirm('Delete this message?')) return;
//     try { await api.del(`/admin/messages/${m.id}`); setItems((xs) => xs.filter((x) => x.id !== m.id)); }
//     catch (e) { setError(errMsg(e)); }
//   }

//   return (
//     <div className="max-w-3xl">
//       <h1 className="mb-6 text-2xl font-bold">Messages</h1>
//       {error && <p className="mb-4 text-red-600">{error}</p>}
//       {items.length === 0 && <p className="text-slate-500">No messages yet.</p>}
//       <div className="space-y-3">
//         {items.map((m) => (
//           <Card key={m.id}>
//             <button onClick={() => view(m)} className="flex w-full items-center justify-between text-left">
//               <div>
//                 <div className={m.read ? '' : 'font-bold'}>{m.name} <span className="font-normal text-slate-500">· {m.email}</span></div>
//                 <div className="text-sm text-slate-500">{m.subject || m.body.slice(0, 60)}</div>
//               </div>
//               <div className="text-xs text-slate-500">
//                 {!m.read && <span className="mr-2 rounded-full bg-accent px-2 py-0.5 text-white">new</span>}
//                 {new Date(m.createdAt).toLocaleDateString()}
//               </div>
//             </button>
//             {open === m.id && (
//               <div className="mt-4 border-t border-slate-200 pt-4 dark:border-slate-800">
//                 <p className="whitespace-pre-line">{m.body}</p>
//                 <div className="mt-4 flex gap-2">
//                   <a href={`mailto:${m.email}?subject=Re: ${encodeURIComponent(m.subject || '')}`}><Button>Reply</Button></a>
//                   <Button variant="ghost" onClick={() => setRead(m, false)}>Mark unread</Button>
//                   <Button variant="danger" onClick={() => remove(m)}>Delete</Button>
//                 </div>
//               </div>
//             )}
//           </Card>
//         ))}
//       </div>
//     </div>
//   );
// }
import { useEffect, useState } from 'react';
import { api, errMsg } from '../lib/api.js';
import { PageHeader, Alert, Empty, Skeleton, ConfirmDialog } from './AdminUI.jsx';
import { Inbox, Mail, Trash, Arrow, Eye } from '../components/fx/Icons.jsx';

const when = (d) => {
  const x = new Date(d);
  const same = x.toDateString() === new Date().toDateString();
  return same ? x.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : x.toLocaleDateString([], { month: 'short', day: 'numeric' });
};

export default function MessagesPage() {
  const [items, setItems] = useState(null);
  const [sel, setSel] = useState(null);
  const [tab, setTab] = useState('all');
  const [error, setError] = useState('');
  const [confirm, setConfirm] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => { api.get('/admin/messages').then(setItems).catch((e) => setError(errMsg(e))); }, []);

  async function setRead(m, read) {
    try {
      const upd = await api.patch(`/admin/messages/${m.id}`, { read });
      setItems((xs) => xs.map((x) => (x.id === m.id ? upd : x)));
    } catch (e) { setError(errMsg(e)); }
  }
  function open(m) { setSel(m.id); if (!m.read) setRead(m, true); }
  async function remove() {
    setBusy(true);
    try {
      await api.del(`/admin/messages/${confirm.id}`);
      setItems((xs) => xs.filter((x) => x.id !== confirm.id));
      if (sel === confirm.id) setSel(null);
    } catch (e) { setError(errMsg(e)); }
    finally { setBusy(false); setConfirm(null); }
  }

  const unread = items?.filter((m) => !m.read).length || 0;
  const list = (items || []).filter((m) => tab === 'all' || !m.read);
  const cur = items?.find((m) => m.id === sel);

  return (
    <div>
      <PageHeader icon={Inbox} title="Messages" badge={unread ? `${unread} new` : null}
        subtitle="Messages sent through the contact form on your portfolio." />
      {error && <div className="mb-5"><Alert>{error}</Alert></div>}
      {!items ? <Skeleton rows={4} /> : items.length === 0 ? (
        <Empty icon={Inbox} title="Inbox is empty" text="When someone uses the contact form, their message will show up here." />
      ) : (
        <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
          <div className={`${cur ? 'hidden lg:block' : ''}`}>
            <div className="mb-3 flex gap-2">
              {[['all', `All (${items.length})`], ['unread', `Unread (${unread})`]].map(([k, t]) => (
                <button key={k} onClick={() => setTab(k)}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${tab === k ? 'bg-accent text-white shadow-lg shadow-accent/30' : 'glass hover:text-accent'}`}>
                  {t}
                </button>
              ))}
            </div>
            <div className="space-y-2">
              {list.map((m) => (
                <button key={m.id} onClick={() => open(m)}
                  className={`glass flex w-full items-center gap-3 rounded-2xl p-3.5 text-left transition hover:-translate-y-0.5 hover:border-accent/40 ${
                    sel === m.id ? '!border-accent ring-2 ring-accent/20' : ''}`}>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-accent to-cyan-400 font-bold text-white">
                    {m.name[0]?.toUpperCase()}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2">
                      <span className={`truncate ${m.read ? 'font-medium' : 'font-extrabold'}`}>{m.name}</span>
                      <span className="shrink-0 font-mono text-[11px] text-slate-400">{when(m.createdAt)}</span>
                    </span>
                    <span className="block truncate text-sm text-slate-500">{m.subject || m.body}</span>
                  </span>
                  {!m.read && <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-spark shadow-[0_0_10px_var(--spark)]" />}
                </button>
              ))}
              {list.length === 0 && <p className="py-8 text-center text-slate-500">No unread messages.</p>}
            </div>
          </div>

          <div className={`${cur ? '' : 'hidden lg:block'}`}>
            {cur ? (
              <div className="glass rounded-3xl p-6 sm:p-8">
                <button onClick={() => setSel(null)} className="mb-4 flex items-center gap-1.5 text-sm font-medium text-accent lg:hidden">
                  <Arrow className="h-4 w-4 rotate-180" /> Back to inbox
                </button>
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200/70 pb-5 dark:border-white/10">
                  <div className="flex items-center gap-4">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-linear-to-br from-accent to-spark text-xl font-bold text-white">
                      {cur.name[0]?.toUpperCase()}
                    </span>
                    <div>
                      <div className="text-lg font-extrabold">{cur.name}</div>
                      <a href={`mailto:${cur.email}`} className="text-sm text-accent">{cur.email}</a>
                    </div>
                  </div>
                  <div className="font-mono text-xs text-slate-500">{new Date(cur.createdAt).toLocaleString()}</div>
                </div>
                {cur.subject && <h2 className="mt-5 text-xl font-bold">{cur.subject}</h2>}
                <p className="mt-4 whitespace-pre-line text-lg leading-relaxed text-slate-700 dark:text-slate-300">{cur.body}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a className="btn-glow" href={`mailto:${cur.email}?subject=${encodeURIComponent('Re: ' + (cur.subject || ''))}`}>
                    <Mail className="h-4 w-4" /> Reply by email
                  </a>
                  <button className="btn-outline" onClick={() => setRead(cur, false)}><Eye className="h-4 w-4" /> Mark unread</button>
                  <button className="btn-outline !text-red-500 hover:!border-red-500" onClick={() => setConfirm(cur)}>
                    <Trash className="h-4 w-4" /> Delete
                  </button>
                </div>
              </div>
            ) : (
              <div className="glass hidden h-full min-h-[320px] flex-col items-center justify-center rounded-3xl text-center text-slate-500 lg:flex">
                <Inbox className="mb-3 h-10 w-10 text-accent/60" />
                Select a message to read it
              </div>
            )}
          </div>
        </div>
      )}
      <ConfirmDialog open={!!confirm} busy={busy} title="Delete message?"
        text={`The message from ${confirm?.name || ''} will be permanently deleted.`}
        onConfirm={remove} onCancel={() => setConfirm(null)} />
    </div>
  );
}
