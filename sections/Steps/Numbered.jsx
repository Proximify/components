import { H3, Icon, P, Span } from '@uniweb/kit'
import Stacked from './Stacked.jsx'

// The steps numbered side by side, in boxes that share their borders, each with its icon. The boxes
// fill every row they start: the columns suit the number of steps, and the last step takes the room a
// short last row leaves, since a cell left empty would show the borders' colour.
const COLUMNS = {
  2: 'sm:grid-cols-2',
  3: 'md:grid-cols-3',
  4: 'sm:grid-cols-2 lg:grid-cols-4',
  5: 'sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5',
  6: 'sm:grid-cols-2 lg:grid-cols-3',
  7: 'sm:grid-cols-2 lg:grid-cols-4',
  8: 'sm:grid-cols-2 lg:grid-cols-4',
}
const LAST = {
  5: 'sm:col-span-2 lg:col-span-2 xl:col-span-1',
  7: 'sm:col-span-2 lg:col-span-2',
}
// Past eight, two columns, then four, the last step spanning what its row has left.
const MORE_LAST = { 1: 'lg:col-span-4', 2: 'lg:col-span-3', 3: 'lg:col-span-2' }
const columnsFor = (count) => COLUMNS[count] ?? (count > 8 ? 'sm:grid-cols-2 lg:grid-cols-4' : '')
const lastFor = (count) =>
  count > 8 ? `${count % 2 ? 'sm:col-span-2' : ''} ${MORE_LAST[count % 4] ?? ''}`.trim() : LAST[count] ?? ''

export default function Numbered({ head, steps, note, action }) {
  const last = lastFor(steps.length)
  return (
    <Stacked head={head} note={note} action={action}>
      <ol className={`mt-12 grid gap-px overflow-hidden rounded-[var(--fit-radius)] border border-border bg-[color:var(--border)] ${columnsFor(steps.length)}`}>
        {steps.map((step, i) => (
          <li key={i} className={`bg-section p-7 ${i === steps.length - 1 ? last : ''}`}>
            <span className="flex items-center justify-between">
              <span className="fit-figure text-6xl !text-[color:var(--link)]" aria-hidden="true">{i + 1}</span>
              {step.icon ? <Icon {...step.icon} size="28" className="text-subtle" /> : null}
            </span>
            {step.when ? <Span text={step.when} className="fit-label mt-5 block" /> : null}
            <H3 text={step.name} className={step.when ? 'fit-title mt-1' : 'fit-title mt-5'} />
            {step.lines.length ? <P text={step.lines} className="fit-copy mt-2" /> : null}
          </li>
        ))}
      </ol>
    </Stacked>
  )
}
