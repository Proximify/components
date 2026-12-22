import { H3, Icon, P, Span } from '@uniweb/kit'
import Action from '../../components/Action.jsx'
import Checklist from '../../components/Checklist.jsx'
import Photo from '../../components/Photo.jsx'

// The points as rows under the opening, each beside its own picture, the pictures alternating from
// side to side: the first on the right, or on the left (`left`). A point's small label (a year, a kind)
// or its icon, when it has one, takes the place of its counter.
export default function Alternating({ head, points, note, more, left = false }) {
  return (
    <>
      {head}
      <div className="mt-14 space-y-14 lg:space-y-20">
        {points.map((point, i) => {
          const flip = (i % 2 === 1) !== left
          return (
            <div key={i} className={`grid items-center gap-8 ${point.picture ? 'lg:grid-cols-2 lg:gap-16' : ''}`}>
              {point.picture ? <Photo image={point.picture} className={`aspect-[4/3] ${flip ? 'lg:order-2' : ''}`} /> : null}
              <div className="max-w-xl">
                {point.icon ? <Icon {...point.icon} size="28" className="mb-3 block text-link" /> : null}
                {point.label ? (
                  <Span text={point.label} className="fit-label block" />
                ) : !point.icon ? (
                  <span className="font-display text-sm [font-weight:var(--fit-title-weight,600)] tracking-[0.2em] text-link" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                ) : null}
                <H3 text={point.name} className={`fit-headline !text-[2.2rem] ${point.label || !point.icon ? 'mt-3' : ''}`} />
                {point.lines.length ? <P text={point.lines} className="fit-copy mt-4" /> : null}
                <Checklist look="card" entries={point.checklist} className="mt-5" />
                <Action link={point.link} kind="go" className="mt-5" />
              </div>
            </div>
          )
        })}
      </div>
      {note ? <P text={note} className="fit-small mt-12 max-w-3xl" /> : null}
      <Action link={more} kind="go" className={note ? 'mt-7' : 'mt-12'} />
    </>
  )
}
