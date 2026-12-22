import { checklistOf, figuresOf, picturesOf } from '../../utils/content.js'
import Alone from './Alone.jsx'
import Beside from './Beside.jsx'
import Over from './Over.jsx'
import PictureGrid from './PictureGrid.jsx'
import Stacked from './Stacked.jsx'

// The opening of a page. The front desk reads its words, its pictures and its settings, and hands
// them to the arrangement: the words over the picture, beside it, above it, beside a grid of
// pictures, or alone. Each arrangement draws the same words (Opening.jsx).

const ARRANGEMENTS = { over: Over, beside: Beside, stacked: Stacked, grid: PictureGrid, text: Alone }
const GLOW = { left: 'fit-glow', right: 'fit-glow fit-glow-right', floor: 'fit-glow fit-glow-floor', none: '' }
const FOCUS = { center: '50% 50%', top: '50% 15%', bottom: '50% 85%', left: '15% 50%', right: '85% 50%' }

// The content chooses where it can: with no picture and no video the words stand alone, and words
// over the picture, or beside a grid of them, need a picture: a video alone sits beside them.
function arrangementOf(asked, images, media) {
  const layout = ARRANGEMENTS[asked] ? asked : 'over'
  if (layout === 'text' || !media.length) return 'text'
  if ((layout === 'over' || layout === 'grid') && !images.length) return 'beside'
  return layout
}

export default function Hero({ content, params, block }) {
  // Each picture with its dark version, which is no picture of its own (utils/content.js).
  const images = picturesOf(content.images)
  const media = picturesOf(content.media)
  const display = params.size === 'display'
  const Arrangement = ARRANGEMENTS[arrangementOf(params.layout, images, media)]
  return (
    <Arrangement
      opening={{
        icon: content.icons[0],
        label: content.pretitle,
        heading: content.title,
        subtitle: content.subtitle,
        lede: content.paragraphs.slice(0, 2),
        checklist: checklistOf(content.lists[0]),
        links: content.links.slice(0, 2),
        figures: figuresOf(content.items),
      }}
      picture={images[0]}
      pictures={images.slice(0, 4)}
      media={media}
      block={block}
      display={display}
      center={params.align === 'center'}
      pictureLeft={params.side === 'left'}
      glow={GLOW[params.glow] ?? GLOW.left}
      focus={FOCUS[params.focus] || FOCUS.center}
    />
  )
}
