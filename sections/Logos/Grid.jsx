import Mark, { wordless } from './Mark.jsx'

// Boxes for the number of marks: logos alone two to a row on a phone, marks with words one.
function gridCols(count, logosOnly) {
  const phone = logosOnly ? 'grid-cols-2' : 'grid-cols-1'
  if (count <= 2) return `${phone} sm:grid-cols-2`
  if (count === 3) return `${phone} sm:grid-cols-3`
  if (count === 5 || count === 6 || count === 9) return `${phone} sm:grid-cols-3`
  return `${phone} sm:grid-cols-2 lg:grid-cols-4`
}

// The marks as a grid of boxes under the opening.
export default function Grid({ opening, marks }) {
  return (
    <div className="fit-wrap">
      {opening}
      <ul className={`grid gap-4 ${gridCols(marks.length, marks.every((mark) => wordless(mark) && mark.logo))}`}>
        {marks.map((mark, i) => (
          <li key={i}>
            <Mark mark={mark} boxed />
          </li>
        ))}
      </ul>
    </div>
  )
}
