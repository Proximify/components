import { Link } from '@uniweb/kit'
import Glyph from './Glyph.jsx'

// A phone number as people write one: "(555) 555-0142", "01632 960 471", "+1 555 555 0142".
const NUMBER = /\+?\(?\d[\d\s().-]{5,}\d/

// A link's label. The number of a link to dial stays whole: a label too long for its button breaks
// before the number, never inside it.
function Label({ to, text }) {
  const found = /^tel:/i.test(to) ? String(text).match(NUMBER) : null
  if (!found) return text
  return (
    <>
      {found.input.slice(0, found.index)}
      <span className="whitespace-nowrap">{found[0]}</span>
      {found.input.slice(found.index + found[0].length)}
    </>
  )
}

// One link, drawn as a button (`action` or `quiet`) or as a text link that reads as the next step
// (`go`). A link's label is the plain text the author wrote, drawn as text.
export default function Action({ link, href, label, kind = 'action', small = false, arrow = false, className = '', ...rest }) {
  const to = href ?? link?.href
  const text = label ?? link?.label
  if (!to || !text) return null
  const classes =
    kind === 'go'
      ? `fit-go ${className}`
      : `fit-btn ${kind === 'quiet' ? 'fit-btn-quiet' : 'fit-btn-action'} ${small ? 'fit-btn-sm' : ''} ${className}`
  return (
    <Link href={to} className={classes} {...rest}>
      <span>
        <Label to={to} text={text} />
      </span>
      {(arrow || kind === 'go') && <Glyph name="arrow" size={18} className="fit-arrow" />}
    </Link>
  )
}

// The links of a section as a row of actions: the first is the main one, the rest are quiet.
export function Actions({ links = [], className = '', small = false, quiet = 'go' }) {
  if (!links.length) return null
  return (
    <div className={`flex flex-wrap items-center gap-x-6 gap-y-4 ${className}`}>
      {links.map((link, i) => (
        <Action key={`${link.href}-${i}`} link={link} kind={i === 0 ? 'action' : quiet} arrow={i === 0} small={small} />
      ))}
    </div>
  )
}
