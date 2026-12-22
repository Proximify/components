import { checklistOf, picturesOf } from '../../utils/content.js'
import Above from './Above.jsx'
import Beside from './Beside.jsx'
import Over from './Over.jsx'

// One thing with its picture. The front desk reads its words, its picture and its settings, and
// hands them to the arrangement: the picture on the left or the right of the words (Beside), above
// them (Above), or behind them (Over). Each draws the same words (Story.jsx).

const ARRANGEMENTS = { beside: Beside, stacked: Above, over: Over }
const SHAPE = { portrait: 'aspect-[4/5]', landscape: 'aspect-[4/3]', square: 'aspect-square', round: 'aspect-square rounded-full' }

export default function Spotlight({ content, params, block }) {
  const quote = content.quotes[0]
  const story = {
    label: content.pretitle,
    heading: content.title,
    subtitle: content.subtitle,
    quote: quote?.paragraphs?.[0] ?? (typeof quote === 'string' ? quote : null),
    lede: content.paragraphs.slice(0, 4),
    points: checklistOf(content.lists[0]),
    links: content.links.slice(0, 2),
  }
  const person = Boolean(params.person)
  const pictures = picturesOf(content.images)
  const picture = { media: picturesOf(content.media), block, icon: content.icons[0], shape: SHAPE[params.picture] || SHAPE.portrait, person }

  // Behind the words needs a picture to lie behind: without one, the picture sits beside the words.
  const layout = params.layout === 'over' && !pictures[0] ? 'beside' : params.layout
  const Arrangement = ARRANGEMENTS[layout] || Beside
  return (
    <Arrangement
      story={story}
      picture={picture}
      backdrop={pictures[0]}
      person={person}
      pictureRight={(layout || 'beside') === 'beside' && params.side === 'right'}
      narrow={params.picture === 'round' || params.picture === 'square'}
    />
  )
}
