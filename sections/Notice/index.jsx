import { words } from '../../utils/words.js'
import Bar from './Bar.jsx'
import { endOf } from './until.js'
import LABELS from './labels.js'

/**
 * A notice across the top of every page — opening hours that changed, a move, a holiday closing —
 * above the header, with its links as small outlined buttons (Bar.jsx). The front desk reads the
 * notice and its settings: its words, its links, its colour, its arrangement, when it ends and
 * whether a visitor may close it.
 */
export default function Notice({ content, params }) {
  const labels = words(content, LABELS)
  return (
    <Bar
      message={content.title || content.paragraphs[0]}
      links={content.links.filter((link) => link?.href && link.label).slice(0, 2)}
      icon={content.icons[0]}
      tone={params.tone}
      spread={params.layout === 'spread'}
      ends={endOf(params.until, params.timezone)}
      closable={params.closable !== false}
      closeLabel={labels.close}
    />
  )
}
