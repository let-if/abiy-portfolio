// import { Link } from 'react-router-dom';

// export default function NotFound() {
//   return (
//     <div className="p-20 text-center">
//       <h1 className="text-5xl font-bold">404</h1>
//       <p className="mt-2 text-slate-500">Page not found.</p>
//       <Link to="/" className="mt-4 inline-block text-accent">Go home</Link>
//     </div>
//   );
// }
import { Link } from 'react-router-dom';
import CircuitBackground from '../components/fx/CircuitBackground.jsx';

export default function NotFound() {
  return (
    <div className="relative isolate flex min-h-screen flex-col items-center justify-center overflow-hidden bg-slate-50 p-10 text-center dark:bg-[#050816]">
      <div className="absolute inset-0 -z-10"><CircuitBackground density={0.7} /></div>
      <div className="text-gradient text-8xl font-extrabold">404</div>
      <p className="mt-3 font-mono text-slate-500">open circuit — this page does not exist</p>
      <Link to="/" className="btn-glow mt-8">Back to home</Link>
    </div>
  );
}
