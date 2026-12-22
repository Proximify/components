import Words from './Words.jsx'
import { plain } from './Say.jsx'

// The opening of most sections: a small label, the heading, a line under it, and a lede — Words'
// `section` look. Each is the author's text, drawn through kit so what they mark (bold, a link, an
// accent) renders. A title that is not the parser's — a label's words, a record's field — comes as
// `plainTitle`, drawn as text.
export default function Head({ pretitle, title, plainTitle, subtitle, lede, center = false, bar = true, className = '' }) {
  if (!title && !plainTitle && !pretitle && !lede && !subtitle) return null
  return <Words look="section" label={pretitle} heading={plainTitle ? plain(plainTitle) : title} subtitle={subtitle} lede={lede} center={center} bar={bar} className={className} />
}
