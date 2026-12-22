import { P } from '@uniweb/kit'
import Action from '../../components/Action.jsx'
import Head from '../../components/Head.jsx'
import { words } from '../../utils/words.js'
import Cards from './Cards.jsx'
import LABELS from './labels.js'
import Table from './Table.jsx'

// Plans or packages side by side, as cards or as a table that ticks what each includes: two
// workers beside this file, under the section's opening and above its notes and action.
const LAYOUTS = { cards: Cards, table: Table }

const first = (slot) => (Array.isArray(slot) ? slot[0] : slot)

// A plan, read from one item: the label that marks it, its name, its price and the line under it,
// a line about it, what it includes and its button.
function planOf(item) {
  const lines = Array.isArray(item.subtitle) ? item.subtitle : item.subtitle ? [item.subtitle] : []
  return {
    badge: first(item.pretitle),
    name: item.title,
    price: lines[0],
    per: lines[1],
    line: item.paragraphs[0],
    includes: (item.lists[0] || []).map((entry) => entry.paragraphs?.[0]).filter(Boolean),
    button: item.links[0],
  }
}

export default function Plans({ content, params }) {
  const plans = content.items.filter((item) => item.title).map(planOf)
  const [lede, ...notes] = content.paragraphs
  if (!plans.length && !content.title && !content.pretitle) return null
  const Layout = LAYOUTS[params.layout] || Cards
  const center = params.align !== 'left'
  const action = content.links[0]

  return (
    <div className="fit-wrap">
      <Head pretitle={content.pretitle} title={content.title} lede={lede} center={center} />
      {plans.length ? (
        <div className={content.pretitle || content.title || lede ? 'mt-12' : ''}>
          <Layout plans={plans} labels={words(content, LABELS)} />
        </div>
      ) : null}
      {notes.map((note, i) => (
        <P key={i} text={note} className={`fit-small mt-10 max-w-2xl ${center ? 'mx-auto text-center' : ''}`} />
      ))}
      {action ? (
        <div className={`mt-10 flex ${center ? 'justify-center' : ''}`}>
          <Action link={action} arrow />
        </div>
      ) : null}
    </div>
  )
}

// The section's band, on its wrapper (styles.css § Page frame).
Plans.className = 'fit-band'
