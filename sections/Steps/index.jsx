import Head from '../../components/Head.jsx'
import Milestones from './Milestones.jsx'
import Numbered from './Numbered.jsx'
import Timeline from './Timeline.jsx'

// Things in order: numbered steps side by side, milestones whose headings are set large, or a
// timeline down the page. Each arrangement is a worker beside this file.
const LAYOUTS = { numbered: Numbered, milestones: Milestones, timeline: Timeline }

// A step: when it happens (Day 1, 9:00), its heading (for a milestone, the year), its line or two,
// and its icon.
const stepOf = (item) => ({ when: item.pretitle, name: item.title, lines: item.paragraphs.slice(0, 2), icon: item.icons[0] })

export default function Steps({ content, params }) {
  const Layout = LAYOUTS[params.layout] || Numbered
  return (
    <Layout
      head={<Head pretitle={content.pretitle} title={content.title} lede={content.paragraphs[0]} />}
      steps={content.items.map(stepOf)}
      note={content.paragraphs[1]}
      action={content.links[0]}
    />
  )
}

// The section's band, on its wrapper (styles.css § Page frame).
Steps.className = 'fit-band'
