import { useRef } from 'react'
import { P } from '@uniweb/kit'
import Glyph from '../../components/Glyph.jsx'
import Head from '../../components/Head.jsx'
import Quote from './Quote.jsx'

const BUTTON = 'inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-heading hover:border-[color:var(--link)] hover:text-link'

// A row of quotes a visitor moves through one at a time, by swipe or by its two buttons
// (`labels.previous`, `labels.next`). The row clips what scrolls sideways; the section's band, on
// its wrapper, keeps the room under the buttons, where their focus ring shows.
export default function Slider({ opening, quotes, labels, note }) {
  const track = useRef(null)
  const move = (step) => {
    const el = track.current
    if (!el) return
    el.scrollBy({ left: step * el.clientWidth * 0.9, behavior: 'smooth' })
  }
  return (
    <div className="fit-wrap overflow-x-clip">
      <Head {...opening} />
      <div className="mt-12">
        <ul ref={track} className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none]">
          {quotes.map((q) => (
            <li key={q.key} className="fit-panel w-[85%] shrink-0 snap-start p-8 sm:w-[60%] lg:w-[46%]">
              <Quote q={q} />
            </li>
          ))}
        </ul>
        {quotes.length > 1 ? (
          <div className="mt-4 flex gap-2">
            <button type="button" onClick={() => move(-1)} aria-label={labels.previous} className={BUTTON}>
              <Glyph name="back" size={20} />
            </button>
            <button type="button" onClick={() => move(1)} aria-label={labels.next} className={BUTTON}>
              <Glyph name="arrow" size={20} />
            </button>
          </div>
        ) : null}
      </div>
      {note ? <P text={note} className="fit-small mt-10 max-w-2xl" /> : null}
    </div>
  )
}
