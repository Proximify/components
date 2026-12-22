import Head from '../../components/Head.jsx'
import { words } from '../../utils/words.js'
import Feature from './Feature.jsx'
import Grid from './Grid.jsx'
import LABELS from './labels.js'
import Mosaic from './Mosaic.jsx'
import Row from './Row.jsx'
import { picturesOf } from '../../utils/content.js'

// Pictures of your work, each opening larger, and a before and after where an entry has two
// pictures of one shot: in an even grid, at mixed sizes, in a row that scrolls sideways, or one
// large with the others under it. Each arrangement is a worker beside this file.
const LAYOUTS = { grid: Grid, mosaic: Mosaic, row: Row, feature: Feature }

// Each entry is one of the section's items: its pictures (or video), its caption and its line.
function entriesOf(items) {
  return items
    .map((item) => {
      const media = picturesOf(item.media).filter((m) => m.kind === 'image' || m.kind === 'video')
      return {
        media: media.length ? media : picturesOf(item.images).map((image) => ({ ...image, kind: 'image' })),
        title: item.title,
        line: item.paragraphs[0],
      }
    })
    .filter((entry) => entry.media.length > 0)
}

export default function Gallery({ content, params, block }) {
  const entries = entriesOf(content.items)
  const [lede, note] = content.paragraphs
  if (!entries.length && !content.title && !content.pretitle && !lede) return null
  const Layout = LAYOUTS[params.layout] || Grid
  return (
    <Layout
      head={<Head pretitle={content.pretitle} title={content.title} lede={lede} />}
      opened={Boolean(content.pretitle || content.title || lede)}
      entries={entries}
      block={block}
      labels={words(content, LABELS)}
      columns={params.columns}
      note={note}
      action={content.links[0]}
    />
  )
}

// The section's band, on its wrapper (styles.css § Page frame).
Gallery.className = 'fit-band'
