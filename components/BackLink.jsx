import { Link } from '@uniweb/kit'
import Glyph from './Glyph.jsx'

// The way back from a page to the page above it, drawn: the arrow and that page's name. `to` is
// `{ href, label }`, as utils/anchors.js `wayBack` gives it; a plain click steps back to the page
// where the visitor left it (kit's `back`).
export default function BackLink({ to, className = '' }) {
  if (!to) return null
  return (
    <Link href={to.href} back className={`fit-label inline-flex min-h-11 items-center gap-2 ${className}`}>
      <Glyph name="back" size={16} />
      {to.label}
    </Link>
  )
}
