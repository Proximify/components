import Say from '../Say.jsx'
import { Cover, Kicker, More, Named, Tags, filled } from './parts.jsx'
import { Row } from './rows.jsx'

// A collection drawn with its first entry leading, large, and the rest beside it as rows
// (Collection.jsx): one look for every kind of entry — the newest article, a shop's best seller.

/** `price` writes a price beside a name; `focus` keeps a part of the leading picture in view. */
function Lead({ entries, top = 'mt-12', price, focus }) {
  const [first, ...rest] = entries
  return (
    <div className={`grid items-start gap-8 ${rest.length ? 'lg:grid-cols-[1.25fr_1fr] lg:gap-12' : ''} ${top}`}>
      <article className="fit-panel fit-edge group relative flex flex-col overflow-clip before:z-[1]">
        <Cover picture={first.picture} className="aspect-video" position={focus} />
        <div className="p-7 sm:p-9">
          <Kicker entry={first} className="mb-3" />
          <Named entry={first} price={price} as="h3" className="fit-headline !text-[calc(clamp(1.9rem,3.4vw,2.4rem)*var(--type-headings,1))]" />
          {filled(first.subtitle) ? <Say as="p" text={first.subtitle} className="fit-small mt-3" /> : null}
          {filled(first.line) ? <Say as="p" text={first.line} className="fit-lede mt-3 max-w-xl" /> : null}
          <Tags tags={first.tags} className="mt-4" />
          <More words={first.href && first.more} className="mt-6" />
        </div>
      </article>
      {rest.length ? <Row entries={rest} top="" price={price} stacked /> : null}
    </div>
  )
}

export const LEADS = {
  lead: Lead,
}
