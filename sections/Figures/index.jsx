import Head from '../../components/Head.jsx'
import { figuresOf, picturesOf } from '../../utils/content.js'
import Bars from './Bars.jsx'
import Beside from './Beside.jsx'
import Grid from './Grid.jsx'
import Ledger from './Ledger.jsx'
import Row from './Row.jsx'

// A few numbers that make your case, each set by the figures worker (components/Figures.jsx): in a
// row, in a grid of cards, beside a picture, or between two rules as in a ledger; or as bars, to
// compare them (Bars.jsx). Beside a picture with none given is a row.
const LAYOUTS = { row: Row, grid: Grid, beside: Beside, ledger: Ledger, bars: Bars }

export default function Figures({ content, params, block }) {
  const figures = figuresOf(content.items.filter((item) => item.title))
  const [lede, note] = content.paragraphs
  if (!figures.length && !content.title && !content.pretitle) return null
  const media = picturesOf(content.media).find((m) => m.kind === 'image' || m.kind === 'video')
  const Layout = LAYOUTS[params.layout === 'beside' && !media ? 'row' : params.layout] || Row
  return (
    <Layout
      head={<Head pretitle={content.pretitle} title={content.title} lede={lede} />}
      opened={Boolean(content.pretitle || content.title || lede)}
      figures={figures}
      large={params.size === 'large'}
      note={note}
      media={media}
      block={block}
      right={params.side === 'right'}
    />
  )
}

// The section's band, on its wrapper (styles.css § Page frame).
Figures.className = 'fit-band'
