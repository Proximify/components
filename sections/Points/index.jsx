import Head from '../../components/Head.jsx'
import { checklistOf, firstPicture } from '../../utils/content.js'
import Alternating from './Alternating.jsx'
import Grid from './Grid.jsx'
import Indexed from './Indexed.jsx'
import Numbered from './Numbered.jsx'
import Plain from './Plain.jsx'

// What sets you apart, in a few points: numbered beside a picture, a grid of points with their
// icons, rows that alternate each point's picture from side to side, a numbered index beside the
// heading, or a grid of points with no mark. Each arrangement is a worker beside this file; a point
// keeps its heading, its line or two, the points under it and its link in every one of them.
const LAYOUTS = { numbered: Numbered, grid: Grid, alternating: Alternating, index: Indexed, plain: Plain }

function pointOf(item) {
  return {
    label: item.pretitle,
    name: item.title,
    lines: item.paragraphs.slice(0, 2),
    icon: item.icons[0],
    picture: firstPicture(item.images),
    checklist: checklistOf(item.lists[0]),
    link: item.links[0],
  }
}

export default function Points({ content, params }) {
  const Layout = LAYOUTS[params.layout] || Numbered
  return (
    <div className="fit-wrap">
      <Layout
        head={<Head pretitle={content.pretitle} title={content.title} lede={content.paragraphs[0]} />}
        points={content.items.map(pointOf)}
        note={content.paragraphs[1]}
        more={content.links[0]}
        picture={firstPicture(content.images)}
        left={params.side === 'left'}
        columns={params.columns}
      />
    </div>
  )
}

// The section's band, on its wrapper (styles.css § Page frame).
Points.className = 'fit-band'
