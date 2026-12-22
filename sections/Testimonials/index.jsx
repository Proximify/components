import { useWebsite } from '@uniweb/kit'
import { ratingOf, testimonialOf } from '../../components/records.js'
import { longDate } from '../../utils/dates.js'
import { fill, words } from '../../utils/words.js'
import Beside from './Beside.jsx'
import Grid from './Grid.jsx'
import LABELS from './labels.js'
import Lead from './Lead.jsx'
import Slider from './Slider.jsx'
import StructuredRecords from '../../components/StructuredRecords.jsx'
import { firstPicture } from '../../utils/content.js'

// What people say: a grid of quotes, one large with the rest beside it, a row a visitor moves
// through one at a time, or the quotes beside a picture. Each arrangement is a worker beside this
// file, drawing each quote with Quote.jsx.
const LAYOUTS = { grid: Grid, lead: Lead, slider: Slider, beside: Beside }

// One shape for a quote, whether a testimonial record (plain text, read by components/records.js)
// or written in the section (the author's text, which may carry bold or a link). The records come
// first, as many as the section's query gives (its `limit`), then the quotes written here, each with
// the rating in its `rating` block, as Team does with people: a query added to the section never hides
// what the author wrote, nor a quote written here the records.
function quotesOf(content) {
  const records = (content.data.quotes || []).map(testimonialOf)
  const written = content.items
    .filter((item) => item.paragraphs.length)
    .map((item, i) => ({
      key: `written-${i}`,
      html: true,
      quote: item.paragraphs,
      name: item.title,
      context: item.subtitle || item.pretitle,
      photo: item.images[0]?.url || null,
      rating: ratingOf(item.data.rating),
    }))
  return [...records, ...written]
}

function TestimonialsSection({ content, params }) {
  const { website } = useWebsite()
  const locale = website.getActiveLocale()
  const labels = words(content, LABELS)
  // A section with no quotes, none written and none among its records, draws nothing.
  const quotes = quotesOf(content).map((q) => ({
    ...q,
    rated: q.rating ? fill(labels.rating, { n: q.rating }) : null,
    when: q.date ? longDate(q.date, locale) : '',
  }))
  if (!quotes.length) return null
  const Layout = LAYOUTS[params.layout] || Grid
  return (
    <Layout
      opening={{ pretitle: content.pretitle, title: content.title, lede: content.paragraphs[0] }}
      quotes={quotes}
      labels={labels}
      note={content.paragraphs[1]}
      photo={firstPicture(content.images)}
      watermark={Boolean(params.watermark)}
    />
  )
}

// The section, and its quotes stated in schema.org's words (components/StructuredRecords.jsx).
export default function Testimonials(props) {
  return (
    <>
      <TestimonialsSection {...props} />
      <StructuredRecords block={props.block} type="@std/testimonial" records={props.content?.data?.quotes} />
    </>
  )
}

// The section's band, on its wrapper (styles.css § Page frame).
Testimonials.className = 'fit-band'
