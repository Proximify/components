import { H3, P, Span } from '@uniweb/kit'
import Action from '../../components/Action.jsx'
import Checklist from '../../components/Checklist.jsx'
import { COLS } from '../../components/Collection.jsx'

// The points in a grid of `columns`, each its heading and its line or two, with neither an icon nor a
// number: points of equal weight that are not steps, such as a lab's questions in a band under its
// opening. With no heading over them, the grid is all the section holds.
export default function Plain({ head, points, note, more, columns }) {
  return (
    <>
      {head}
      <ul className={`grid gap-x-10 gap-y-8 [&:not(:first-child)]:mt-12 ${COLS[columns] || COLS[3]}`}>
        {points.map((point, i) => (
          <li key={i} className="min-w-0">
            {point.label ? <Span text={point.label} className="fit-label mb-1 block" /> : null}
            <H3 text={point.name} className="fit-title" />
            {point.lines.length ? <P text={point.lines} className="fit-copy mt-2" /> : null}
            <Checklist look="card" entries={point.checklist} className="mt-4" />
            <Action link={point.link} kind="go" className="mt-3" />
          </li>
        ))}
      </ul>
      {note ? <P text={note} className="fit-small mt-10 max-w-3xl" /> : null}
      <Action link={more} kind="go" className="mt-8" />
    </>
  )
}
