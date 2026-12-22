import Mark from './Mark.jsx'

// The marks in a row that wraps, centred, under the opening.
export default function Row({ opening, marks }) {
  return (
    <div className="fit-wrap">
      {opening}
      <ul className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
        {marks.map((mark, i) => (
          <li key={i}>
            <Mark mark={mark} />
          </li>
        ))}
      </ul>
    </div>
  )
}
