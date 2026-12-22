import { useRef } from 'react'
import { P } from '@uniweb/kit'
import Action from '../../components/Action.jsx'
import Glyph from '../../components/Glyph.jsx'
import Shot, { Caption } from './Shot.jsx'

// The row's first picture lines up with the page's column, and its last can scroll to the same line.
const EDGE = 'max(var(--page-gutter), calc((100% - var(--page-width)) / 2))'

const BUTTON = 'inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-heading hover:border-[color:var(--link)] hover:text-link'

// One row that scrolls sideways: by swipe, trackpad or keyboard, and by its two buttons beside the
// opening (`labels.previous`, `labels.next`; `labels.row` names the row). It runs from edge to edge
// of the window, its first picture on the page's column, with the note and the action under it.
export default function Row({ head, entries, block, labels, note, action }) {
  const track = useRef(null)
  const move = (direction) => {
    const el = track.current
    if (el) el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: 'smooth' })
  }
  return (
    <div>
      <div className="fit-wrap flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        {head}
        {entries.length > 1 ? (
          <div className="flex shrink-0 gap-2">
            <button type="button" onClick={() => move(-1)} aria-label={labels.previous} className={BUTTON}>
              <Glyph name="back" size={20} />
            </button>
            <button type="button" onClick={() => move(1)} aria-label={labels.next} className={BUTTON}>
              <Glyph name="arrow" size={20} />
            </button>
          </div>
        ) : null}
      </div>
      <div
        ref={track}
        role="region"
        aria-label={labels.row}
        tabIndex={0}
        className="mt-10 overflow-x-auto pb-4 [scrollbar-width:thin] snap-x snap-mandatory"
        style={{ paddingInline: EDGE, scrollPaddingInline: EDGE }}
      >
        <ul className="flex gap-5">
          {entries.map((entry, i) => (
            <li key={i} className="w-72 shrink-0 snap-start sm:w-80">
              <figure>
                <Shot entry={entry} block={block} labels={labels} className="aspect-[4/5]" grip="handle" />
                <Caption entry={entry} className="mt-4" />
              </figure>
            </li>
          ))}
        </ul>
      </div>
      {note || action ? (
        <div className="fit-wrap">
          {note ? <P text={note} className="fit-small mt-8 max-w-3xl" /> : null}
          {action ? <Action link={action} arrow className="mt-10" /> : null}
        </div>
      ) : null}
    </div>
  )
}
