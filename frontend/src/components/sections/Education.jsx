// import SectionShell from '../SectionShell.jsx';
// import Timeline from './Timeline.jsx';
// import { dateRange } from '../../lib/format.js';

// export default function Education({ data, section }) {
//   const items = data.education.map((e) => ({
//     id: e.id,
//     title: [e.degree, e.field].filter(Boolean).join(' – '),
//     subtitle: e.institution,
//     meta: e.gpa ? `GPA: ${e.gpa}` : '',
//     dates: dateRange(e.startDate, e.endDate, e.current),
//     description: e.description,
//   }));
//   return <SectionShell section={section}><Timeline items={items} /></SectionShell>;
// }
import SectionShell from '../SectionShell.jsx';
import Timeline from './Timeline.jsx';
import { Cap } from '../fx/Icons.jsx';
import { dateRange } from '../../lib/format.js';

export default function Education({ data, section }) {
  const items = data.education.map((e) => ({
    id: e.id,
    title: [e.degree, e.field].filter(Boolean).join(' – '),
    subtitle: e.institution,
    meta: e.gpa ? `GPA: ${e.gpa}` : '',
    dates: dateRange(e.startDate, e.endDate, e.current),
    description: e.description,
    live: e.current,
  }));
  return <SectionShell section={section}><Timeline items={items} icon={Cap} /></SectionShell>;
}
