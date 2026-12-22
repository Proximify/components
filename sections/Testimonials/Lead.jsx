import { H2, P, Span } from '@uniweb/kit'
import Head from '../../components/Head.jsx'
import Quote from './Quote.jsx'

// The opening's heading set large and faint behind the large quote, as a word such as your name or
// what you make. A screen reader hears it as the heading.
function Watermark({ title }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 flex select-none items-center justify-center">
      <Span text={Array.isArray(title) ? title[0] : title} className="whitespace-nowrap font-display text-[clamp(6rem,19vw,16rem)] [font-weight:var(--fit-heading-weight,700)] leading-none text-heading opacity-[0.06] [text-transform:var(--fit-heading-case)]" />
    </div>
  )
}

// One large quote and the rest beside it, under the opening; with `watermark`, the opening's
// heading lies behind the large quote instead of above the quotes.
export default function Lead({ opening, quotes, note, watermark = false }) {
  const [first, ...rest] = quotes
  const word = watermark && opening.title ? opening.title : null
  return (
    <div className={word ? 'fit-wrap overflow-x-clip' : 'fit-wrap'}>
      {word ? (
        <>
          <H2 text={word} className="fit-sr" />
          <Head pretitle={opening.pretitle} lede={opening.lede} />
        </>
      ) : (
        <Head {...opening} />
      )}
      <div className="mt-12 grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
        <div className={word ? 'fit-edge isolate pt-8' : 'fit-edge pt-8'}>
          {word ? <Watermark title={word} /> : null}
          <Quote q={first} size="lg" />
        </div>
        {rest.length ? (
          <ul className="space-y-8">
            {rest.map((q) => (
              <li key={q.key} className="border-t border-border pt-6">
                <Quote q={q} />
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      {note ? <P text={note} className="fit-small mt-10 max-w-2xl" /> : null}
    </div>
  )
}
