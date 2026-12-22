
// import { useState, useEffect, useRef } from 'react';
// import { useNavigate, Navigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext.jsx';
// import { errMsg } from '../lib/api.js';

// /* Build a sine wave path (one wide strip that loops seamlessly every `period` px) */
// function wavePath(amp, period, phase, width = 1800, mid = 100) {
//   let d = '';
//   for (let x = 0; x <= width; x += 10) {
//     const y = mid + amp * Math.sin(((x / period) * 2 * Math.PI) + phase);
//     d += (x === 0 ? 'M' : 'L') + x + ' ' + y.toFixed(2) + ' ';
//   }
//   return d;
// }

// const PHASES = [
//   { color: '#ef4444', phase: 0 },                    // L1
//   { color: '#facc15', phase: (2 * Math.PI) / 3 },    // L2
//   { color: '#38bdf8', phase: (4 * Math.PI) / 3 },    // L3
// ];

// const styles = `
// @keyframes lg-wave { from { transform: translateX(0); } to { transform: translateX(-300px); } }
// @keyframes lg-spin { to { transform: rotate(360deg); } }
// @keyframes lg-spin-rev { to { transform: rotate(-360deg); } }
// @keyframes lg-breaker { 0% { box-shadow: 0 0 0 0 rgba(250,204,21,.5), 0 0 40px rgba(250,204,21,.25); } 70% { box-shadow: 0 0 0 30px rgba(250,204,21,0), 0 0 60px rgba(250,204,21,.35); } 100% { box-shadow: 0 0 0 0 rgba(250,204,21,0), 0 0 40px rgba(250,204,21,.25); } }
// @keyframes lg-expand { from { clip-path: circle(0% at 50% 50%); } to { clip-path: circle(150% at 50% 50%); } }
// @keyframes lg-draw { from { stroke-dashoffset: 1; opacity: 0; } 10% { opacity: 1; } to { stroke-dashoffset: 0; opacity: 1; } }
// @keyframes lg-flash { 0% { opacity: .9; } 100% { opacity: 0; } }
// @keyframes lg-rise { from { opacity: 0; transform: translateY(24px) scale(.96); filter: blur(8px); } to { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); } }
// @keyframes lg-out { to { opacity: 0; transform: scale(1.06); filter: blur(10px); } }
// @keyframes lg-card { from { opacity: 0; transform: translateY(36px) scale(.96); } to { opacity: 1; transform: translateY(0) scale(1); } }
// @keyframes lg-blink { 0%,100% { opacity: 1; } 50% { opacity: .25; } }
// @keyframes lg-load { from { width: 0%; } to { width: 100%; } }
// @keyframes lg-scan { from { transform: translateY(-100%); } to { transform: translateY(100vh); } }
// @keyframes lg-glow { 0%,100% { text-shadow: 0 0 12px rgba(250,204,21,.6), 0 0 30px rgba(250,204,21,.3); } 50% { text-shadow: 0 0 20px rgba(250,204,21,.95), 0 0 50px rgba(250,204,21,.55); } }

// .lg-wave { animation: lg-wave 6s linear infinite; }
// .lg-wave-2 { animation-duration: 8s; }
// .lg-spin { animation: lg-spin 14s linear infinite; }
// .lg-spin-rev { animation: lg-spin-rev 9s linear infinite; }
// .lg-breaker { animation: lg-breaker 2.2s infinite; transition: transform .25s ease; }
// .lg-breaker:hover { transform: scale(1.06); }
// .lg-breaker:active { transform: scale(.95); }
// .lg-expand { animation: lg-expand .95s cubic-bezier(.7,0,.2,1) forwards; }
// .lg-trace { stroke-dasharray: 1; stroke-dashoffset: 1; animation: lg-draw .9s ease-out forwards; }
// .lg-flash { animation: lg-flash .7s ease-out forwards; }
// .lg-rise { animation: lg-rise .8s cubic-bezier(.2,.8,.2,1) both; }
// .lg-out { animation: lg-out .5s ease forwards; }
// .lg-card { animation: lg-card .85s cubic-bezier(.2,.8,.2,1) both; }
// .lg-led { animation: lg-blink 1.4s infinite; }
// .lg-load { animation: lg-load 2s linear forwards; }
// .lg-scan { animation: lg-scan 5s linear infinite; }
// .lg-glow { animation: lg-glow 2.2s ease-in-out infinite; }
// `;

// /* Background: blueprint grid + three-phase sine waves + scan line */
// function Background() {
//   return (
//     <div className="pointer-events-none absolute inset-0 overflow-hidden">
//       <div
//         className="absolute inset-0 opacity-[0.12]"
//         style={{
//           backgroundImage:
//             'linear-gradient(rgba(56,189,248,.8) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,.8) 1px, transparent 1px)',
//           backgroundSize: '40px 40px',
//         }}
//       />
//       <div
//         className="absolute inset-0"
//         style={{ background: 'radial-gradient(ellipse at center, transparent 30%, #03070d 85%)' }}
//       />
//       <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 opacity-40">
//         <svg className="h-[200px] w-full" preserveAspectRatio="none" viewBox="0 0 1500 200">
//           {PHASES.map((p, i) => (
//             <g key={p.color} className={`lg-wave ${i === 1 ? 'lg-wave-2' : ''}`}>
//               <path d={wavePath(55, 300, p.phase)} fill="none" stroke={p.color} strokeWidth="2" style={{ filter: `drop-shadow(0 0 6px ${p.color})` }} />
//             </g>
//           ))}
//         </svg>
//       </div>
//       <div className="lg-scan absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-transparent via-cyan-400/10 to-transparent" />
//     </div>
//   );
// }

// const Icon = ({ d }) => (
//   <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
//     <path d={d} />
//   </svg>
// );

// const field =
//   'w-full rounded-lg border border-cyan-400/20 bg-[#06111c]/80 py-3.5 pl-12 pr-4 font-mono text-sm text-cyan-50 placeholder-cyan-200/30 outline-none transition focus:border-amber-300/70 focus:bg-[#0a1a2b] focus:ring-4 focus:ring-amber-300/10';

// const Corner = ({ pos }) => {
//   const map = {
//     tl: 'left-0 top-0 border-l-2 border-t-2 rounded-tl-xl',
//     tr: 'right-0 top-0 border-r-2 border-t-2 rounded-tr-xl',
//     bl: 'bottom-0 left-0 border-b-2 border-l-2 rounded-bl-xl',
//     br: 'bottom-0 right-0 border-b-2 border-r-2 rounded-br-xl',
//   };
//   return <span className={`absolute h-6 w-6 border-amber-300/80 ${map[pos]}`} />;
// };

// export default function Login() {
//   const { user, login } = useAuth();
//   const go = useNavigate();
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState('');
//   const [busy, setBusy] = useState(false);

//   // idle -> expanding -> welcome -> leaving -> form
//   const [stage, setStage] = useState('idle');
//   const cardRef = useRef(null);

//   useEffect(() => {
//     let t;
//     if (stage === 'expanding') t = setTimeout(() => setStage('welcome'), 900);
//     if (stage === 'welcome') t = setTimeout(() => setStage('leaving'), 2000);
//     if (stage === 'leaving') t = setTimeout(() => setStage('form'), 500);
//     return () => clearTimeout(t);
//   }, [stage]);

//   if (user) return <Navigate to="/admin" replace />;

//   async function submit(e) {
//     e.preventDefault();
//     setBusy(true); setError('');
//     try { await login(email, password); go('/admin'); }
//     catch (err) { setError(errMsg(err)); }
//     finally { setBusy(false); }
//   }

//   const showForm = stage === 'form';

//   return (
//     <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#03070d] p-6 text-white">
//       <style>{styles}</style>
//       <Background />

//       {/* Stage 1: main breaker / energize button */}
//       {stage === 'idle' && (
//         <div className="relative z-10 flex flex-col items-center gap-8">
//           <div className="relative flex h-60 w-60 items-center justify-center">
//             <svg className="lg-spin absolute inset-0" viewBox="0 0 200 200" fill="none">
//               <circle cx="100" cy="100" r="96" stroke="rgba(56,189,248,.5)" strokeWidth="1.5" strokeDasharray="4 10" />
//             </svg>
//             <svg className="lg-spin-rev absolute inset-4" viewBox="0 0 200 200" fill="none">
//               <circle cx="100" cy="100" r="96" stroke="rgba(250,204,21,.7)" strokeWidth="2" strokeDasharray="60 30 10 30" strokeLinecap="round" />
//             </svg>
//             <button
//               onClick={() => setStage('expanding')}
//               className="lg-breaker relative flex h-36 w-36 flex-col items-center justify-center gap-1 rounded-full border-4 border-amber-300/80 bg-gradient-to-b from-[#12263a] to-[#050d17] text-amber-300"
//               style={{ boxShadow: 'inset 0 4px 12px rgba(255,255,255,.08), inset 0 -10px 20px rgba(0,0,0,.6)' }}
//               aria-label="Login"
//             >
//               <svg className="h-12 w-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                 <path d="M12 2v10" />
//                 <path d="M18.4 6.6a9 9 0 1 1-12.8 0" />
//               </svg>
//               <span className="text-sm font-bold tracking-[0.3em]">LOGIN</span>
//             </button>
//           </div>
//           <div className="text-center font-mono text-xs tracking-[0.35em] text-cyan-200/60">
//             <p>MAIN BREAKER · <span className="text-red-400">OPEN</span></p>
//             <p className="mt-2 text-cyan-200/40">PRESS TO ENERGIZE</p>
//           </div>
//         </div>
//       )}

//       {/* Stage 2/3: power spreads from center to four corners + welcome */}
//       {(stage === 'expanding' || stage === 'welcome' || stage === 'leaving') && (
//         <div className="lg-expand fixed inset-0 z-20 flex items-center justify-center bg-[#040b14]">
//           <div
//             className="absolute inset-0 opacity-[0.14]"
//             style={{
//               backgroundImage:
//                 'linear-gradient(rgba(56,189,248,.9) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,.9) 1px, transparent 1px)',
//               backgroundSize: '40px 40px',
//             }}
//           />
//           <div className="lg-flash absolute inset-0 bg-amber-300/30" />

//           {/* circuit traces to the 4 corners */}
//           <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
//             {[
//               'M50 50 H66 V30 H84 V10 H98',
//               'M50 50 V68 H30 V84 H12 V98',
//               'M50 50 H34 V70 H16 V90 H2',
//               'M50 50 V32 H70 V16 H90 V2',
//             ].map((d, i) => (
//               <path
//                 key={i}
//                 d={d}
//                 pathLength="1"
//                 className="lg-trace"
//                 stroke={i % 2 ? '#38bdf8' : '#facc15'}
//                 strokeWidth="2"
//                 vectorEffect="non-scaling-stroke"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 style={{ filter: 'drop-shadow(0 0 6px currentColor)', animationDelay: `${i * 0.06}s` }}
//               />
//             ))}
//           </svg>

//           {(stage === 'welcome' || stage === 'leaving') && (
//             <div className={`relative text-center ${stage === 'leaving' ? 'lg-out' : 'lg-rise'}`}>
//               <p className="mb-4 flex items-center justify-center gap-2 font-mono text-xs tracking-[0.4em] text-emerald-300">
//                 <span className="lg-led h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
//                 SYSTEM ENERGIZED
//               </p>
//               <h1 className="text-5xl font-extrabold sm:text-7xl">
//                 Welcome <span className="lg-glow text-amber-300">Abiy</span>
//               </h1>
//               <p className="mt-4 font-mono text-xs uppercase tracking-[0.3em] text-cyan-200/70 sm:text-sm">
//                 Electrical Power &amp; Control Engineering
//               </p>
//               <div className="mx-auto mt-7 h-1.5 w-64 overflow-hidden rounded-full bg-white/10">
//                 <div className="lg-load h-full rounded-full bg-gradient-to-r from-amber-300 via-cyan-300 to-emerald-300" />
//               </div>
//               <p className="mt-3 font-mono text-[10px] tracking-[0.3em] text-cyan-200/40">LOADING CONTROL PANEL…</p>
//             </div>
//           )}
//         </div>
//       )}

//       {/* Stage 4: control-panel login form */}
//       {showForm && (
//         <div ref={cardRef} className="lg-card relative z-10 w-full max-w-md">
//           <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-amber-300/40 via-transparent to-cyan-400/40 blur-sm" />
//           <div className="relative rounded-2xl border border-cyan-400/20 bg-[#07121e]/90 p-8 shadow-2xl backdrop-blur-xl sm:p-10">
//             <Corner pos="tl" /><Corner pos="tr" /><Corner pos="bl" /><Corner pos="br" />

//             {/* status bar */}
//             <div className="mb-6 flex items-center justify-between font-mono text-[10px] tracking-[0.25em] text-cyan-200/50">
//               <span className="flex items-center gap-2">
//                 <span className="lg-led h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
//                 GRID ONLINE
//               </span>
//               <span>50 Hz · 3Φ</span>
//             </div>

//             <div
//               className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-300/50 bg-gradient-to-b from-[#12263a] to-[#06111c] text-amber-300"
//               style={{ boxShadow: '0 0 30px rgba(250,204,21,.25), inset 0 2px 0 rgba(255,255,255,.08)' }}
//             >
//               <svg className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
//                 <path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" />
//               </svg>
//             </div>

//             <h1 className="text-center text-3xl font-bold">Welcome back, <span className="text-amber-300">Abiy</span></h1>
//             <p className="mb-8 mt-2 text-center font-mono text-xs tracking-[0.2em] text-cyan-200/50">
//               AUTHENTICATE TO ACCESS CONTROL PANEL
//             </p>

//             <form onSubmit={submit} className="space-y-4">
//               <div>
//                 <label className="mb-1.5 block font-mono text-[10px] tracking-[0.25em] text-cyan-200/50">OPERATOR EMAIL</label>
//                 <div className="relative">
//                   <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-cyan-300/60">
//                     <Icon d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm18 2l-10 7L2 6" />
//                   </span>
//                   <input className={field} type="email" placeholder="Email" required value={email} onChange={(e) => setEmail(e.target.value)} />
//                 </div>
//               </div>

//               <div>
//                 <label className="mb-1.5 block font-mono text-[10px] tracking-[0.25em] text-cyan-200/50">ACCESS KEY</label>
//                 <div className="relative">
//                   <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-cyan-300/60">
//                     <Icon d="M5 11h14a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1zm2 0V7a5 5 0 0 1 10 0v4" />
//                   </span>
//                   <input className={field} type="password" placeholder="Password" required value={password} onChange={(e) => setPassword(e.target.value)} />
//                 </div>
//               </div>

//               {error && (
//                 <p className="rounded-lg border border-red-400/30 bg-red-500/10 px-4 py-2.5 font-mono text-xs text-red-300">⚠ {error}</p>
//               )}

//               <button
//                 type="submit"
//                 disabled={busy}
//                 className="group relative mt-2 w-full overflow-hidden rounded-lg border border-amber-300/60 bg-gradient-to-r from-amber-400 to-amber-300 py-3.5 font-bold tracking-[0.2em] text-[#06111c] shadow-lg shadow-amber-400/20 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-amber-400/40 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
//               >
//                 <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
//                 <span className="relative">{busy ? 'ENERGIZING…' : 'AUTHORIZE ACCESS'}</span>
//               </button>
//             </form>

//             <div className="mt-6 flex justify-center gap-2">
//               {['#ef4444', '#facc15', '#38bdf8'].map((c) => (
//                 <span key={c} className="h-1.5 w-10 rounded-full" style={{ background: c, boxShadow: `0 0 8px ${c}` }} />
//               ))}
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
import { useState, useEffect, useRef } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { errMsg } from '../lib/api.js';

/* Build a sine wave path (one wide strip that loops seamlessly every `period` px) */
function wavePath(amp, period, phase, width = 1800, mid = 100) {
  let d = '';
  for (let x = 0; x <= width; x += 10) {
    const y = mid + amp * Math.sin(((x / period) * 2 * Math.PI) + phase);
    d += (x === 0 ? 'M' : 'L') + x + ' ' + y.toFixed(2) + ' ';
  }
  return d;
}

const PHASES = [
  { color: '#8b5cf6', phase: 0 },                    // L1 violet
  { color: '#d946ef', phase: (2 * Math.PI) / 3 },    // L2 fuchsia
  { color: '#22d3ee', phase: (4 * Math.PI) / 3 },    // L3 cyan
];

const styles = `
@keyframes lg-wave { from { transform: translateX(0); } to { transform: translateX(-300px); } }
@keyframes lg-spin { to { transform: rotate(360deg); } }
@keyframes lg-spin-rev { to { transform: rotate(-360deg); } }
@keyframes lg-breaker { 0% { box-shadow: 0 0 0 0 rgba(139,92,246,.55), 0 0 40px rgba(99,102,241,.3); } 70% { box-shadow: 0 0 0 30px rgba(139,92,246,0), 0 0 60px rgba(99,102,241,.45); } 100% { box-shadow: 0 0 0 0 rgba(139,92,246,0), 0 0 40px rgba(99,102,241,.3); } }
@keyframes lg-expand { from { clip-path: circle(0% at 50% 50%); } to { clip-path: circle(150% at 50% 50%); } }
@keyframes lg-draw { from { stroke-dashoffset: 1; opacity: 0; } 10% { opacity: 1; } to { stroke-dashoffset: 0; opacity: 1; } }
@keyframes lg-flash { 0% { opacity: .9; } 100% { opacity: 0; } }
@keyframes lg-rise { from { opacity: 0; transform: translateY(24px) scale(.96); filter: blur(8px); } to { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); } }
@keyframes lg-out { to { opacity: 0; transform: scale(1.06); filter: blur(10px); } }
@keyframes lg-card { from { opacity: 0; transform: translateY(36px) scale(.96); } to { opacity: 1; transform: translateY(0) scale(1); } }
@keyframes lg-blink { 0%,100% { opacity: 1; } 50% { opacity: .25; } }
@keyframes lg-load { from { width: 0%; } to { width: 100%; } }
@keyframes lg-scan { from { transform: translateY(-100%); } to { transform: translateY(100vh); } }
@keyframes lg-shine { to { background-position: 200% center; } }

.lg-wave { animation: lg-wave 6s linear infinite; }
.lg-wave-2 { animation-duration: 8s; }
.lg-spin { animation: lg-spin 14s linear infinite; }
.lg-spin-rev { animation: lg-spin-rev 9s linear infinite; }
.lg-breaker { animation: lg-breaker 2.2s infinite; transition: transform .25s ease; }
.lg-breaker:hover { transform: scale(1.06); }
.lg-breaker:active { transform: scale(.95); }
.lg-expand { animation: lg-expand .95s cubic-bezier(.7,0,.2,1) forwards; }
.lg-trace { stroke-dasharray: 1; stroke-dashoffset: 1; animation: lg-draw .9s ease-out forwards; }
.lg-flash { animation: lg-flash .7s ease-out forwards; }
.lg-rise { animation: lg-rise .8s cubic-bezier(.2,.8,.2,1) both; }
.lg-out { animation: lg-out .5s ease forwards; }
.lg-card { animation: lg-card .85s cubic-bezier(.2,.8,.2,1) both; }
.lg-led { animation: lg-blink 1.4s infinite; }
.lg-load { animation: lg-load 2s linear forwards; }
.lg-scan { animation: lg-scan 5s linear infinite; }
.lg-shine { background: linear-gradient(90deg,#fff,#c4b5fd,#67e8f9,#fff); background-size: 200% auto; -webkit-background-clip: text; background-clip: text; color: transparent; animation: lg-shine 3s linear infinite; }
`;

/* Background: soft glow blobs + grid + three-phase sine waves + scan line */
function Background() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -left-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-violet-600/40 blur-3xl" />
      <div className="absolute -bottom-40 -right-32 h-[30rem] w-[30rem] rounded-full bg-cyan-500/30 blur-3xl" />
      <div className="absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-fuchsia-500/20 blur-3xl" />
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at center, transparent 30%, #070714 85%)' }}
      />
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 opacity-40">
        <svg className="h-[200px] w-full" preserveAspectRatio="none" viewBox="0 0 1500 200">
          {PHASES.map((p, i) => (
            <g key={p.color} className={`lg-wave ${i === 1 ? 'lg-wave-2' : ''}`}>
              <path d={wavePath(55, 300, p.phase)} fill="none" stroke={p.color} strokeWidth="2" style={{ filter: `drop-shadow(0 0 6px ${p.color})` }} />
            </g>
          ))}
        </svg>
      </div>
      <div className="lg-scan absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-transparent via-violet-400/10 to-transparent" />
    </div>
  );
}

const Icon = ({ d }) => (
  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

const field =
  'w-full rounded-2xl border border-white/10 bg-white/5 py-3.5 pl-12 pr-4 font-mono text-sm text-white placeholder-white/40 outline-none backdrop-blur transition focus:border-violet-400/70 focus:bg-white/10 focus:ring-4 focus:ring-violet-500/20';

const Corner = ({ pos }) => {
  const map = {
    tl: 'left-0 top-0 border-l-2 border-t-2 rounded-tl-2xl',
    tr: 'right-0 top-0 border-r-2 border-t-2 rounded-tr-2xl',
    bl: 'bottom-0 left-0 border-b-2 border-l-2 rounded-bl-2xl',
    br: 'bottom-0 right-0 border-b-2 border-r-2 rounded-br-2xl',
  };
  return <span className={`absolute h-6 w-6 border-violet-300/80 ${map[pos]}`} />;
};

export default function Login() {
  const { user, login } = useAuth();
  const go = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  // idle -> expanding -> welcome -> leaving -> form
  const [stage, setStage] = useState('idle');
  const cardRef = useRef(null);

  useEffect(() => {
    let t;
    if (stage === 'expanding') t = setTimeout(() => setStage('welcome'), 900);
    if (stage === 'welcome') t = setTimeout(() => setStage('leaving'), 2000);
    if (stage === 'leaving') t = setTimeout(() => setStage('form'), 500);
    return () => clearTimeout(t);
  }, [stage]);

  if (user) return <Navigate to="/admin" replace />;

  async function submit(e) {
    e.preventDefault();
    setBusy(true); setError('');
    try { await login(email, password); go('/admin'); }
    catch (err) { setError(errMsg(err)); }
    finally { setBusy(false); }
  }

  const showForm = stage === 'form';

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#070714] p-6 text-white">
      <style>{styles}</style>
      <Background />

      {/* Stage 1: main breaker / energize button */}
      {stage === 'idle' && (
        <div className="relative z-10 flex flex-col items-center gap-8">
          <div className="relative flex h-60 w-60 items-center justify-center">
            <svg className="lg-spin absolute inset-0" viewBox="0 0 200 200" fill="none">
              <circle cx="100" cy="100" r="96" stroke="rgba(34,211,238,.5)" strokeWidth="1.5" strokeDasharray="4 10" />
            </svg>
            <svg className="lg-spin-rev absolute inset-4" viewBox="0 0 200 200" fill="none">
              <circle cx="100" cy="100" r="96" stroke="rgba(167,139,250,.8)" strokeWidth="2" strokeDasharray="60 30 10 30" strokeLinecap="round" />
            </svg>
            <button
              onClick={() => setStage('expanding')}
              className="lg-breaker relative flex h-36 w-36 flex-col items-center justify-center gap-1 rounded-full border-4 border-white/20 bg-gradient-to-br from-violet-500 via-indigo-500 to-cyan-400 text-white"
              style={{ boxShadow: 'inset 0 2px 0 rgba(255,255,255,.4), inset 0 -8px 16px rgba(0,0,0,.25)' }}
              aria-label="Login"
            >
              <svg className="h-12 w-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2v10" />
                <path d="M18.4 6.6a9 9 0 1 1-12.8 0" />
              </svg>
              <span className="text-sm font-bold tracking-[0.3em]">LOGIN</span>
            </button>
          </div>
          <div className="text-center font-mono text-xs tracking-[0.35em] text-violet-200/60">
            <p>MAIN BREAKER · <span className="text-red-400">OPEN</span></p>
            <p className="mt-2 text-violet-200/40">PRESS TO ENERGIZE</p>
          </div>
        </div>
      )}

      {/* Stage 2/3: power spreads from center to four corners + welcome */}
      {(stage === 'expanding' || stage === 'welcome' || stage === 'leaving') && (
        <div className="lg-expand fixed inset-0 z-20 flex items-center justify-center bg-gradient-to-br from-violet-700 via-indigo-800 to-slate-950">
          <div
            className="absolute inset-0 opacity-[0.1]"
            style={{
              backgroundImage:
                'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />
          <div className="lg-flash absolute inset-0 bg-violet-300/30" />

          {/* circuit traces to the 4 corners */}
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
            {[
              'M50 50 H66 V30 H84 V10 H98',
              'M50 50 V68 H30 V84 H12 V98',
              'M50 50 H34 V70 H16 V90 H2',
              'M50 50 V32 H70 V16 H90 V2',
            ].map((d, i) => (
              <path
                key={i}
                d={d}
                pathLength="1"
                className="lg-trace"
                stroke={i % 2 ? '#67e8f9' : '#c4b5fd'}
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ filter: 'drop-shadow(0 0 6px currentColor)', animationDelay: `${i * 0.06}s` }}
              />
            ))}
          </svg>

          {(stage === 'welcome' || stage === 'leaving') && (
            <div className={`relative text-center ${stage === 'leaving' ? 'lg-out' : 'lg-rise'}`}>
              <p className="mb-4 flex items-center justify-center gap-2 font-mono text-xs tracking-[0.4em] text-emerald-300">
                <span className="lg-led h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
                SYSTEM ENERGIZED
              </p>
              <h1 className="text-5xl font-extrabold sm:text-7xl">
                Welcome <span className="lg-shine">Abiy</span>
              </h1>
              <p className="mt-4 font-mono text-xs uppercase tracking-[0.3em] text-violet-200/80 sm:text-sm">
                Electrical Power &amp; Control Engineering
              </p>
              <div className="mx-auto mt-7 h-1.5 w-64 overflow-hidden rounded-full bg-white/10">
                <div className="lg-load h-full rounded-full bg-gradient-to-r from-violet-300 via-fuchsia-300 to-cyan-300" />
              </div>
              <p className="mt-3 font-mono text-[10px] tracking-[0.3em] text-violet-200/50">LOADING CONTROL PANEL…</p>
            </div>
          )}
        </div>
      )}

      {/* Stage 4: control-panel login form */}
      {showForm && (
        <div ref={cardRef} className="lg-card relative z-10 w-full max-w-md">
          <div className="absolute -inset-px rounded-[2rem] bg-gradient-to-br from-violet-500/60 via-transparent to-cyan-400/60 blur-sm" />
          <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.06] p-8 shadow-2xl backdrop-blur-2xl sm:p-10">
            <Corner pos="tl" /><Corner pos="tr" /><Corner pos="bl" /><Corner pos="br" />

            {/* status bar */}
            <div className="mb-6 flex items-center justify-between font-mono text-[10px] tracking-[0.25em] text-white/50">
              <span className="flex items-center gap-2">
                <span className="lg-led h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                GRID ONLINE
              </span>
              <span>50 Hz · 3Φ</span>
            </div>

            <div
              className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-400 text-white"
              style={{ boxShadow: '0 12px 30px -6px rgba(99,102,241,.8), inset 0 2px 0 rgba(255,255,255,.4)' }}
            >
              <svg className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
                <path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" />
              </svg>
            </div>

            <h1 className="text-center text-3xl font-bold">Welcome back, <span className="lg-shine">Abiy</span></h1>
            <p className="mb-8 mt-2 text-center font-mono text-xs tracking-[0.2em] text-white/50">
              AUTHENTICATE TO ACCESS CONTROL PANEL
            </p>

            <form onSubmit={submit} className="space-y-4">
              <div>
                <label className="mb-1.5 block font-mono text-[10px] tracking-[0.25em] text-white/50">OPERATOR EMAIL</label>
                <div className="relative">
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/40">
                    <Icon d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm18 2l-10 7L2 6" />
                  </span>
                  <input className={field} type="email" placeholder="Email" required value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[10px] tracking-[0.25em] text-white/50">ACCESS KEY</label>
                <div className="relative">
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/40">
                    <Icon d="M5 11h14a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1zm2 0V7a5 5 0 0 1 10 0v4" />
                  </span>
                  <input className={field} type="password" placeholder="Password" required value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>
              </div>

              {error && (
                <p className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-2.5 font-mono text-xs text-red-300">⚠ {error}</p>
              )}

              <button
                type="submit"
                disabled={busy}
                className="group relative mt-2 w-full overflow-hidden rounded-2xl bg-gradient-to-r from-violet-500 via-indigo-500 to-cyan-500 py-3.5 font-bold tracking-[0.2em] text-white shadow-lg shadow-indigo-500/30 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-500/40 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <span className="relative">{busy ? 'ENERGIZING…' : 'AUTHORIZE ACCESS'}</span>
              </button>
            </form>

            <div className="mt-6 flex justify-center gap-2">
              {['#8b5cf6', '#d946ef', '#22d3ee'].map((c) => (
                <span key={c} className="h-1.5 w-10 rounded-full" style={{ background: c, boxShadow: `0 0 8px ${c}` }} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}