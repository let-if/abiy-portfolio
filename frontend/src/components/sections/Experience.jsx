// import SectionShell from '../SectionShell.jsx';
// import Timeline from './Timeline.jsx';
// import { dateRange, label } from '../../lib/format.js';

// export default function Experience({ data, section }) {
//   const items = data.experiences.map((e) => ({
//     id: e.id,
//     title: e.role,
//     subtitle: e.organization,
//     meta: [label(e.type), e.location].filter(Boolean).join(' · '),
//     dates: dateRange(e.startDate, e.endDate, e.current),
//     description: e.description,
//   }));
//   return <SectionShell section={section}><Timeline items={items} /></SectionShell>;
// }
import SectionShell from '../SectionShell.jsx';
import Timeline from './Timeline.jsx';
import { Briefcase } from '../fx/Icons.jsx';
import { dateRange, label } from '../../lib/format.js';

export default function Experience({ data, section }) {
  const items = data.experiences.map((e) => ({
    id: e.id,
    title: e.role,
    subtitle: e.organization,
    meta: [label(e.type), e.location].filter(Boolean).join(' · '),
    dates: dateRange(e.startDate, e.endDate, e.current),
    description: e.description,
    live: e.current,
  }));
  return <SectionShell section={section}><Timeline items={items} icon={Briefcase} /></SectionShell>;
}
