import { H3, P, Span } from '@uniweb/kit'
import Action from '../../components/Action.jsx'

// A timeline down the page, beside the opening and its action, which stay in view as it scrolls.
export default function Timeline({ head, steps, note, action }) {
  return (
    <div className="fit-wrap">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-[calc(var(--uw-sticky-top,0px)+2rem)] lg:self-start">
          {head}
          {action ? <Action link={action} arrow className="mt-8" /> : null}
        </div>
        <div>
          <ol className="relative mt-12 ml-3 border-l-2 border-[color:var(--border)] sm:ml-5">
            {steps.map((step, i) => (
              <li key={i} className="relative pb-10 pl-8 last:pb-0 sm:pl-12">
                <span className="absolute -left-[0.6rem] top-1 h-4 w-4 rounded-full border-2 border-[color:var(--link)] bg-section" aria-hidden="true" />
                {step.when ? <Span text={step.when} className="fit-label" /> : <span className="fit-label">{String(i + 1).padStart(2, '0')}</span>}
                <H3 text={step.name} className="fit-title mt-2" />
                {step.lines.length ? <P text={step.lines} className="fit-copy mt-2 max-w-2xl" /> : null}
              </li>
            ))}
          </ol>
          {note ? <P text={note} className="fit-small mt-6 max-w-2xl" /> : null}
        </div>
      </div>
    </div>
  )
}
