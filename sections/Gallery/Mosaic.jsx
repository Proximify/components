import { P, Span } from '@uniweb/kit'
import Framed from './Framed.jsx'
import Shot from './Shot.jsx'

// Mixed sizes: columns that fill top to bottom, each picture in a shape from a pattern that
// repeats, so the wall closes up whatever the count.
const MOSAIC = ['aspect-[4/5]', 'aspect-[4/3]', 'aspect-square', 'aspect-[3/4]', 'aspect-[16/10]', 'aspect-[5/4]']

export default function Mosaic({ head, opened, entries, block, labels, note, action }) {
  return (
    <Framed head={head} note={note} action={action}>
      {entries.length ? (
        <div className={`columns-2 gap-4 lg:columns-3 ${opened ? 'mt-12' : ''}`}>
          {entries.map((entry, i) => (
            <figure key={i} className="relative mb-4 break-inside-avoid">
              {/* The caption lies over the foot of the picture, so a pair's corners move to its top. */}
              <Shot entry={entry} block={block} labels={labels} className={MOSAIC[i % MOSAIC.length]} corners="top" />
              {entry.title || entry.line ? (
                <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 rounded-b-[var(--fit-radius)] bg-gradient-to-t from-[color:color-mix(in_oklch,var(--section)_92%,transparent)] via-[color:color-mix(in_oklch,var(--section)_45%,transparent)] to-transparent p-4 pt-14">
                  {entry.title ? <Span text={entry.title} className="block text-sm font-bold text-heading" /> : null}
                  {entry.line ? <P text={entry.line} className="mt-0.5 text-xs leading-snug !text-[color:var(--body)]" /> : null}
                </figcaption>
              ) : null}
            </figure>
          ))}
        </div>
      ) : null}
    </Framed>
  )
}
