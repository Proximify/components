import Photo from '../Photo.jsx'
import Say from '../Say.jsx'
import { Kicker, More, Named, Tags, ZOOM, filled } from './parts.jsx'

// A collection drawn as tiles, the name over the picture (Collection.jsx): one tile for every kind of
// entry — the pictures an author writes, past work, products. The words lie on a veil of the
// section's own colour, dense where they are and fading above them, so they read over any picture
// in a light section and a dark one, touch screens included.

// A tile upright on a phone, where it is the width of the page, so a portrait or a plate shows
// whole above the words; wide where two share a row, taller as more do. Its width is its column's
// (`w-full`): left to its shape and its least height, a tile grows past a narrow column.
const TILE = { 2: 'aspect-[4/5] sm:aspect-[4/3]', 3: 'aspect-[4/5]', 4: 'aspect-[4/5] lg:aspect-[3/4]' }

/** `columns` sets each tile's shape; in two columns, a last tile left alone takes the whole row. */
function Tile({ entries, cols, columns = 3, top = 'mt-12', price, focus }) {
  const two = Number(columns) === 2
  return (
    <ul className={`grid gap-6 ${cols} ${top}`}>
      {entries.map((entry, i) => {
        const alone = two && i === entries.length - 1 && entries.length % 2 === 1
        return (
          <li key={entry.key ?? i} className={`group relative isolate flex min-h-[22rem] w-full flex-col justify-end overflow-clip rounded-[var(--fit-radius)] bg-card ${TILE[columns] || TILE[3]} ${alone ? 'sm:col-span-2 sm:aspect-auto' : ''}`}>
            {entry.picture ? <Photo image={entry.picture} alt="" className="absolute inset-0 rounded-none" imgClassName={ZOOM} position={focus} /> : null}
            {/* Over the picture by its z-index, not a position, so the name's link still covers the tile. */}
            <div className="z-[1] flex flex-col bg-gradient-to-t from-[color:color-mix(in_oklch,var(--section)_96%,transparent)] from-0% via-[color:color-mix(in_oklch,var(--section)_86%,transparent)] via-60% to-transparent to-100% p-6 pt-24 sm:p-7 sm:pt-28">
              <Kicker entry={entry} className="mb-2" />
              <Named entry={entry} price={price} className="fit-headline !text-[calc(clamp(1.6rem,2.6vw,2.1rem)*var(--type-headings,1))]" />
              {filled(entry.subtitle) ? <Say as="p" text={entry.subtitle} className="fit-title mt-2 !text-[1.15rem] !leading-snug !text-[color:var(--link)]" /> : null}
              {filled(entry.line) ? <Say as="p" text={entry.line} className="fit-copy mt-3 line-clamp-3 !text-[color:var(--heading)] opacity-90" /> : null}
              <Tags tags={entry.tags} className="mt-3" />
              <More words={entry.href && entry.more} className="mt-5" />
            </div>
          </li>
        )
      })}
    </ul>
  )
}

// The pictures an author writes (Cards), as the one tile: its small tag, heading, the line under it
// and its line over the picture, where its link leads, the link's words saying so.
function Pictures({ entries, ...rest }) {
  const tiles = entries.map((entry, i) => ({
    key: i,
    href: entry.link?.href || null,
    more: entry.link?.label || '',
    picture: entry.picture?.url ? entry.picture : null,
    label: entry.label,
    name: entry.name,
    subtitle: entry.subtitle,
    line: entry.line,
  }))
  return <Tile {...rest} entries={tiles} />
}

export const TILES = {
  tile: Tile,
  pictures: Pictures,
}
