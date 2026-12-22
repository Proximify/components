import { P } from '@uniweb/kit'
import Head from '../../components/Head.jsx'
import { words } from '../../utils/words.js'
import Grid from './Grid.jsx'
import LABELS from './labels.js'
import Row from './Row.jsx'
import Strip from './Strip.jsx'
import { firstPicture, picturesOf } from '../../utils/content.js'

// The logos and credentials a visitor looks for: in a row, as a grid of boxes, or in a strip that
// moves slowly. Each arrangement is a worker beside this file, drawing each mark with Mark.jsx.
const LAYOUTS = { row: Row, grid: Grid, moving: Strip }

// The marks to show: the section's own logos first, each on its own and named by its alt text,
// then the marks written as entries, each a logo or an icon with its name and line.
function marksOf(content) {
  const logos = picturesOf(content.images)
    .filter((image) => image?.url)
    .map((image) => ({ logo: image, link: image.href ? { href: image.href, target: image.target || undefined } : null }))
  const entries = content.items
    .map((item) => ({
      logo: firstPicture(item.images),
      icon: item.icons[0] || null,
      title: item.title,
      line: item.paragraphs[0] || '',
      link: item.links[0] || null,
    }))
    .filter((mark) => mark.logo || mark.icon || mark.title || mark.line)
  return [...logos, ...entries]
}

export default function Logos({ content, params }) {
  const marks = marksOf(content)
  if (!marks.length) return null
  const Layout = LAYOUTS[params.layout] || Row
  // The opening: a heading, centred, and a small label just above the marks, such as Trusted by.
  const label = content.paragraphs[0]
  const titled = content.pretitle || content.title
  const opening =
    titled || label ? (
      <div className="mb-10">
        {titled ? <Head pretitle={content.pretitle} title={content.title} center /> : null}
        {label ? <P text={label} className={`fit-label text-center ${titled ? 'mt-8' : ''}`} /> : null}
      </div>
    ) : null
  return <Layout opening={opening} marks={marks} labels={words(content, LABELS)} />
}

// The section's band, on its wrapper (styles.css § Page frame).
Logos.className = 'fit-band-tight'
