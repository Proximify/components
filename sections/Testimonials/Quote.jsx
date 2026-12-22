import { P, Span, stripTags } from '@uniweb/kit'
import Glyph from '../../components/Glyph.jsx'
import Monogram from '../../components/Monogram.jsx'
import Stars from '../../components/Stars.jsx'

// One quote, as every arrangement draws it: its rating or a quotation mark, what was said, and who
// said it, their picture (or their initials, for a large quote), their role or company and when. A
// quote is `{ html, quote, name, context, photo, rating, rated, when }`: its words the author's
// (`html`) or a testimonial record's, plain text; `rated` names its rating for a screen reader.
export default function Quote({ q, size = 'md' }) {
  const big = size === 'lg'
  return (
    <figure className="flex h-full flex-col">
      {q.rating ? <Stars value={q.rating} label={q.rated} className="mb-4" /> : <Glyph name="quote" size={big ? 36 : 26} className="mb-4 text-link" />}
      <blockquote className={`font-display [font-weight:var(--fit-quote-weight,500)] leading-snug text-heading ${big ? 'text-[clamp(1.6rem,3vw,2.4rem)]' : 'text-[1.3rem]'}`}>
        {q.html ? <P text={q.quote} className="mb-3 last:mb-0" /> : <p>{q.quote}</p>}
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-4">
        {q.photo || big ? <Monogram name={q.html ? stripTags(q.name) : q.name} photo={q.photo} size={big ? 'md' : 'sm'} /> : null}
        <span className="min-w-0">
          {q.html ? <Span text={q.name} className="block font-bold text-heading" /> : <span className="block font-bold text-heading">{q.name}</span>}
          <span className="fit-small block">
            {q.html && q.context ? <Span text={q.context} /> : q.context}
            {q.when ? `${q.context ? ' · ' : ''}${q.when}` : ''}
          </span>
        </span>
      </figcaption>
    </figure>
  )
}
