import { Link } from '@uniweb/kit'
import Glyph from './Glyph.jsx'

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
      <span>{text}</span>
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
