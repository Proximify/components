import { Icon, Link, Span } from '@uniweb/kit'
import { Img } from '../../components/Versions.jsx'

// One mark, as every arrangement draws it: a logo on its own, or a logo or an icon beside its name
// and line, and a link when it has one. A mark is `{ logo, icon, title, line, link }`, its words
// the author's.

/** A mark with no words: a logo on its own, named by its alt text. */
export const wordless = (mark) => !mark.title && !mark.line

function Logo({ image, size }) {
  return <Img image={image} loading="lazy" decoding="async" className={`block w-auto object-contain ${size}`} />
}

export default function Mark({ mark, boxed = false }) {
  const alone = wordless(mark) && mark.logo
  const body = alone ? (
    <Logo image={mark.logo} size="h-10 max-w-[10rem] sm:h-12" />
  ) : (
    <span className="flex items-center gap-3 text-left">
      {mark.logo ? <Logo image={mark.logo} size="h-9 max-w-[7rem] shrink-0" /> : mark.icon ? <Icon {...mark.icon} size="26" className="shrink-0 text-link" /> : null}
      <span className="min-w-0">
        {mark.title ? <Span text={mark.title} className="block font-bold leading-snug text-heading" /> : null}
        {mark.line ? <Span text={mark.line} className="fit-small mt-0.5 block !text-sm" /> : null}
      </span>
    </span>
  )
  const box = boxed ? `fit-panel flex h-full items-center px-5 py-4 ${alone ? 'justify-center' : ''}` : 'block'
  if (!mark.link?.href) return <div className={box}>{body}</div>
  return (
    <Link href={mark.link.href} target={mark.link.target} aria-label={alone && !mark.logo.alt ? mark.link.label : undefined} className={`${box} transition-opacity hover:opacity-80`}>
      {body}
    </Link>
  )
}
