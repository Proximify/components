import { ChildBlocks, stripTags } from '@uniweb/kit'
import { fill, words } from '../../utils/words.js'
import Single from './Single.jsx'
import Stacked from './Stacked.jsx'
import LABELS from './labels.js'

// The parts of a long page under tabs: a container whose parts are the sections nested in it, in
// their order (`nest:` in the page's page.yml). The front desk reads each part's anchor and the
// words of its heading, draws the part as a section of its own (its theme, background and anchor),
// and hands them to the arrangement: every part one under another under a bar that stays in view
// (Stacked), or one part at a time (Single).

const ARRANGEMENTS = { stacked: Stacked, single: Single }

// A part's tab: the words of its heading, else of its label line, as text.
function nameOf(part) {
  const content = part.parsedContent || {}
  for (const words of [content.title, content.pretitle]) {
    const text = stripTags([].concat(words || []).join(' ')).trim()
    if (text) return text
  }
  return ''
}

// A part's anchor, the id its section has on the page (`#section-<its id>`).
const anchorOf = (part) => `section-${part.stableId || part.id}`

export default function Tabs({ content, params, block }) {
  const labels = words(content, LABELS)
  const parts = (block.childBlocks || []).map((child, i) => ({
    id: anchorOf(child),
    label: nameOf(child) || fill(labels.part, { n: i + 1 }),
    view: <ChildBlocks blocks={[child]} wrapAs="section" />,
  }))
  if (!parts.length) return null
  const Arrangement = ARRANGEMENTS[params.layout] || Stacked
  return <Arrangement parts={parts} label={labels.nav} look={params.mark} left={params.align === 'left'} />
}
