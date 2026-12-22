// import { useEffect, useState } from 'react';
// import { api, errMsg } from '../lib/api.js';
// import Navbar from '../components/public/Navbar.jsx';
// import Footer from '../components/public/Footer.jsx';
// import Hero from '../components/sections/Hero.jsx';
// import About from '../components/sections/About.jsx';
// import Skills from '../components/sections/Skills.jsx';
// import Projects from '../components/sections/Projects.jsx';
// import Experience from '../components/sections/Experience.jsx';
// import Education from '../components/sections/Education.jsx';
// import Achievements from '../components/sections/Achievements.jsx';
// import Certifications from '../components/sections/Certifications.jsx';
// import Publications from '../components/sections/Publications.jsx';
// import Contact from '../components/sections/Contact.jsx';

// // section key (from the Section table) -> component
// const registry = {
//   hero: Hero, about: About, skills: Skills, projects: Projects, experience: Experience,
//   education: Education, achievements: Achievements, certifications: Certifications,
//   publications: Publications, contact: Contact,
// };

// // section key -> array in the API payload that must be non-empty to show it
// const needsData = {
//   skills: 'skills', projects: 'projects', experience: 'experiences', education: 'education',
//   achievements: 'achievements', certifications: 'certifications', publications: 'publications',
// };

// export default function Home() {
//   const [data, setData] = useState(null);
//   const [error, setError] = useState('');

//   useEffect(() => {
//     api.get('/public/portfolio').then(setData).catch((e) => setError(errMsg(e)));
//   }, []);

//   useEffect(() => {
//     if (!data) return;
//     const site = data.settings?.site;
//     if (site?.accent) document.documentElement.style.setProperty('--accent-color', site.accent);
//     document.title = site?.title || data.profile?.fullName || 'Portfolio';
//   }, [data]);

//   if (error) return <p className="p-10 text-center text-red-600">Could not load portfolio: {error}</p>;
//   if (!data) return <p className="p-10 text-center text-slate-500">Loading…</p>;

//   const sections = data.sections.filter(
//     (s) => s.visible && registry[s.key] && (!needsData[s.key] || data[needsData[s.key]]?.length > 0)
//   );
//   const name = data.profile?.fullName || 'Portfolio';

//   return (
//     <>
//       <Navbar name={name} sections={sections} />
//       <main>
//         {sections.map((s) => {
//           const Cmp = registry[s.key];
//           return <Cmp key={s.key} data={data} section={s} />;
//         })}
//       </main>
//       <Footer name={name} text={data.settings?.site?.footerText} />
//     </>
//   );
// }
import { useEffect, useState } from 'react';
import { api, errMsg } from '../lib/api.js';
import Navbar from '../components/public/Navbar.jsx';
import Footer from '../components/public/Footer.jsx';
import Hero from '../components/sections/Hero.jsx';
import About from '../components/sections/About.jsx';
import Skills from '../components/sections/Skills.jsx';
import Projects from '../components/sections/Projects.jsx';
import Experience from '../components/sections/Experience.jsx';
import Education from '../components/sections/Education.jsx';
import Achievements from '../components/sections/Achievements.jsx';
import Certifications from '../components/sections/Certifications.jsx';
import Publications from '../components/sections/Publications.jsx';
import Contact from '../components/sections/Contact.jsx';
import { Bolt } from '../components/fx/Icons.jsx';

const registry = {
  hero: Hero, about: About, skills: Skills, projects: Projects, experience: Experience,
  education: Education, achievements: Achievements, certifications: Certifications,
  publications: Publications, contact: Contact,
};

const needsData = {
  skills: 'skills', projects: 'projects', experience: 'experiences', education: 'education',
  achievements: 'achievements', certifications: 'certifications', publications: 'publications',
};

function Loader({ error }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-50 px-6 text-center dark:bg-[#050816]">
      <Bolt className={`h-12 w-12 text-accent ${error ? '' : 'animate-pulse'}`} />
      {error ? (
        <>
          <p className="text-red-500">Could not load the portfolio: {error}</p>
          <button className="btn-glow" onClick={() => window.location.reload()}>Try again</button>
        </>
      ) : (
        <p className="font-mono text-sm tracking-widest text-slate-500">initializing system…</p>
      )}
    </div>
  );
}

export default function Home() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  // first-time visitors get the dark "control room" look; their toggle choice is remembered afterwards
  useEffect(() => {
    try { if (!localStorage.getItem('theme')) document.documentElement.classList.add('dark'); } catch {}
  }, []);

  useEffect(() => {
    api.get('/public/portfolio').then(setData).catch((e) => setError(errMsg(e)));
  }, []);

  useEffect(() => {
    if (!data) return;
    const site = data.settings?.site;
    if (site?.accent) document.documentElement.style.setProperty('--accent-color', site.accent);
    document.title = site?.title || data.profile?.fullName || 'Portfolio';
  }, [data]);

  if (error) return <Loader error={error} />;
  if (!data) return <Loader />;

  const sections = data.sections.filter(
    (s) => s.visible && registry[s.key] && (!needsData[s.key] || data[needsData[s.key]]?.length > 0)
  );
  const name = data.profile?.fullName || 'Portfolio';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 dark:bg-[#050816] dark:text-slate-200">
      <Navbar name={name} sections={sections} />
      <main>
        {sections.map((s) => {
          const Cmp = registry[s.key];
          return <Cmp key={s.key} data={data} section={s} />;
        })}
      </main>
      <Footer name={name} text={data.settings?.site?.footerText} sections={sections} />
    </div>
  );
}
