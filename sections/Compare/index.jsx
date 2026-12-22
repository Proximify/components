import Head from '../../components/Head.jsx'
import { checklistOf } from '../../utils/content.js'
import Sides from './Sides.jsx'

// Two sides set against each other. Which is which is the order the author wrote them in: the first
// item is what you are compared with, its points crossed out; the second is yours, its points ticked.
// Items past the second are not drawn.
function sideOf(item) {
  return { name: item.title, lines: item.paragraphs.slice(0, 2), points: checklistOf(item.lists[0]) }
}

export default function Compare({ content, params }) {
  const [other, ours] = content.items.map(sideOf)
  return (
    <div className="fit-wrap">
      <Sides
        head={<Head pretitle={content.pretitle} title={content.title} lede={content.paragraphs[0]} />}
        other={other}
        ours={ours}
        note={content.paragraphs[1]}
        more={content.links[0]}
        stacked={params.layout === 'stacked'}
      />
    </div>
  )
}

// The section's band, on its wrapper (styles.css § Page frame).
Compare.className = 'fit-band'
