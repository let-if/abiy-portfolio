// import { useState } from 'react';
// import SectionShell from '../SectionShell.jsx';
// import { Button, inputCls } from '../ui.jsx';
// import { api, errMsg } from '../../lib/api.js';

// export default function Contact({ data, section }) {
//   const p = data.profile || {};
//   const empty = { name: '', email: '', subject: '', body: '', website: '' };
//   const [form, setForm] = useState(empty);
//   const [state, setState] = useState({ status: 'idle', msg: '' });
//   const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

//   async function submit(e) {
//     e.preventDefault();
//     setState({ status: 'sending', msg: '' });
//     try {
//       await api.post('/public/contact', form);
//       setForm(empty);
//       setState({ status: 'ok', msg: 'Thanks! Your message has been sent.' });
//     } catch (err) {
//       setState({ status: 'error', msg: errMsg(err) });
//     }
//   }

//   const info = [['Email', p.email], ['Phone', p.phone], ['Location', p.location]].filter(([, v]) => v);

//   return (
//     <SectionShell section={section}>
//       <div className="grid gap-10 md:grid-cols-[1fr_1.5fr]">
//         <div className="space-y-4">
//           {info.map(([k, v]) => (
//             <div key={k}>
//               <div className="text-xs uppercase tracking-wide text-slate-500">{k}</div>
//               <div className="font-medium">{v}</div>
//             </div>
//           ))}
//           <div className="flex flex-wrap gap-2 pt-2">
//             {data.socialLinks.map((s) => (
//               <a key={s.id} href={s.url} target="_blank" rel="noreferrer"
//                 className="rounded-full border border-slate-300 px-3 py-1 text-sm hover:border-accent hover:text-accent dark:border-slate-700">
//                 {s.platform}
//               </a>
//             ))}
//           </div>
//         </div>
//         <form onSubmit={submit} className="space-y-4">
//           <div className="grid gap-4 sm:grid-cols-2">
//             <input className={inputCls} placeholder="Your name" required value={form.name} onChange={set('name')} />
//             <input className={inputCls} type="email" placeholder="Your email" required value={form.email} onChange={set('email')} />
//           </div>
//           <input className={inputCls} placeholder="Subject (optional)" value={form.subject} onChange={set('subject')} />
//           <textarea className={inputCls} rows={5} placeholder="Message" required minLength={5} value={form.body} onChange={set('body')} />
//           {/* honeypot – hidden from humans, bots fill it */}
//           <input type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')}
//             className="hidden" aria-hidden="true" />
//           <Button type="submit" disabled={state.status === 'sending'}>
//             {state.status === 'sending' ? 'Sending…' : 'Send message'}
//           </Button>
//           {state.msg && (
//             <p className={`text-sm ${state.status === 'ok' ? 'text-green-600' : 'text-red-600'}`}>{state.msg}</p>
//           )}
//         </form>
//       </div>
//     </SectionShell>
//   );
// }
import { useState } from 'react';
import SectionShell from '../SectionShell.jsx';
import Reveal from '../fx/Reveal.jsx';
import { Mail, Phone, Pin, Send } from '../fx/Icons.jsx';
import { api, errMsg } from '../../lib/api.js';

export default function Contact({ data, section }) {
  const p = data.profile || {};
  const empty = { name: '', email: '', subject: '', body: '', website: '' };
  const [form, setForm] = useState(empty);
  const [state, setState] = useState({ status: 'idle', msg: '' });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    setState({ status: 'sending', msg: '' });
    try {
      await api.post('/public/contact', form);
      setForm(empty);
      setState({ status: 'ok', msg: 'Message sent — thank you! I will get back to you soon.' });
    } catch (err) {
      setState({ status: 'error', msg: errMsg(err) });
    }
  }

  const info = [
    [Mail, 'Email', p.email, p.email && `mailto:${p.email}`],
    [Phone, 'Phone', p.phone, p.phone && `tel:${p.phone}`],
    [Pin, 'Location', p.location, null],
  ].filter(([, , v]) => v);

  return (
    <SectionShell section={section}>
      <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
        <Reveal className="space-y-5">
          {info.map(([Ic, k, v, href]) => {
            const body = (
              <div className="glass flex items-center gap-4 rounded-2xl p-4 transition hover:-translate-y-0.5 hover:border-accent/50">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-accent to-cyan-400 text-white">
                  <Ic className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-slate-500">{k}</div>
                  <div className="truncate font-semibold">{v}</div>
                </div>
              </div>
            );
            return href ? <a key={k} href={href} className="block">{body}</a> : <div key={k}>{body}</div>;
          })}
          {data.socialLinks.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2">
              {data.socialLinks.map((s) => (
                <a key={s.id} href={s.url} target="_blank" rel="noreferrer"
                  className="glass rounded-full px-4 py-1.5 text-sm font-medium transition hover:-translate-y-0.5 hover:text-accent">
                  {s.platform}
                </a>
              ))}
            </div>
          )}
        </Reveal>

        <Reveal delay={120}>
          <form onSubmit={submit} className="glass space-y-4 rounded-3xl p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <input className="field" placeholder="Your name" required value={form.name} onChange={set('name')} />
              <input className="field" type="email" placeholder="Your email" required value={form.email} onChange={set('email')} />
            </div>
            <input className="field" placeholder="Subject (optional)" value={form.subject} onChange={set('subject')} />
            <textarea className="field" rows={6} placeholder="Tell me about your project, internship or idea…" required minLength={5}
              value={form.body} onChange={set('body')} />
            <input type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} className="hidden" aria-hidden="true" />
            <button type="submit" disabled={state.status === 'sending'} className="btn-glow w-full sm:w-auto">
              {state.status === 'sending' ? 'Sending…' : <>Send message <Send className="h-4 w-4" /></>}
            </button>
            {state.msg && (
              <p className={`text-sm ${state.status === 'ok' ? 'text-emerald-500' : 'text-red-500'}`}>{state.msg}</p>
            )}
          </form>
        </Reveal>
      </div>
    </SectionShell>
  );
}
