import { P, Span } from '@uniweb/kit'
import Stacked from './Stacked.jsx'

// The milestones of a story, four to a row, each heading (a year, a figure) set large.
export default function Milestones({ head, steps, note, action }) {
  return (
    <Stacked head={head} note={note} action={action}>
      <ol className="mt-12 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <li key={i} className="fit-edge pb-9 pt-6">
            {step.when ? <Span text={step.when} className="fit-label mb-2 block" /> : null}
            <Span text={step.name} className="fit-figure block text-5xl !leading-[0.95] !whitespace-normal [overflow-wrap:anywhere] !text-[color:var(--link)]" />
            {step.lines.length ? <P text={step.lines} className="fit-copy mt-3 !text-[color:var(--heading)]" /> : null}
          </li>
        ))}
      </ol>
    </Stacked>
  )
}
