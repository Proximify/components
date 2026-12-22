import { H3, P, Text } from '@uniweb/kit'
import Action from '../../components/Action.jsx'
import Checklist from '../../components/Checklist.jsx'
import PlanPrice from './PlanPrice.jsx'

const COLS = { 1: 'mx-auto max-w-md', 2: 'mx-auto max-w-4xl md:grid-cols-2', 3: 'lg:grid-cols-3', 4: 'md:grid-cols-2 xl:grid-cols-4' }

// What a plan includes, ticked (components/Checklist.jsx); with nothing listed, the room it would take.
function Includes({ entries }) {
  if (!entries.length) return <div className="flex-1" />
  return <Checklist look="plan" entries={entries.map((entry) => ({ text: entry }))} className="mt-6 flex-1 border-t border-border pt-6" />
}

// The plans as cards side by side; the one with a badge stands out, lit, its button the main one.
export default function Cards({ plans }) {
  return (
    <div className={`grid items-stretch gap-6 ${COLS[Math.min(plans.length, 4)]}`}>
      {plans.map((plan, i) => {
        const featured = Boolean(plan.badge)
        return (
          <article
            key={i}
            className={`fit-panel flex flex-col p-7 sm:p-8 ${featured ? 'fit-edge fit-glow fit-glow-floor overflow-clip !border-[color:var(--link)] lg:-my-3 lg:py-11' : ''}`}
          >
            {featured ? <Text as="p" text={plan.badge} className="fit-tag fit-tag-solid mb-5 self-start" /> : null}
            <H3 text={plan.name} className="fit-title" />
            {plan.line ? <P text={plan.line} className="fit-copy mt-3" /> : null}
            <PlanPrice plan={plan} className="mt-6" />
            <Includes entries={plan.includes} />
            {plan.button ? <Action link={plan.button} kind={featured ? 'action' : 'quiet'} className="mt-8 w-full" /> : null}
          </article>
        )
      })}
    </div>
  )
}
