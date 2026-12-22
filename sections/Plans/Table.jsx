import { P, Span, Text, stripTags } from '@uniweb/kit'
import Action from '../../components/Action.jsx'
import Glyph from '../../components/Glyph.jsx'
import PlanPrice from './PlanPrice.jsx'

// The column of the plan that stands out, tinted with the light's colour.
const TINT = 'bg-[color:color-mix(in_oklch,var(--link)_8%,transparent)]'

const keyOf = (entry) => stripTags(entry).trim().toLowerCase()

// Every thing any plan includes, once each, in the order they first appear.
function rowsOf(plans) {
  const rows = []
  const seen = new Set()
  for (const plan of plans) {
    for (const entry of plan.includes) {
      const key = keyOf(entry)
      if (!key || seen.has(key)) continue
      seen.add(key)
      rows.push({ key, entry })
    }
  }
  return rows
}

function Dash() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true" focusable="false">
      <path d="M7 12h10" />
    </svg>
  )
}

// The plans as a table: a row for each thing a plan includes, ticked under every plan that lists it
// in the same words, a dash under the rest (`labels.included`, `labels.notIncluded` name the two
// for a screen reader); each plan heads its column with its name, its line and its price, and the
// plan with a badge is tinted.
export default function Table({ plans, labels }) {
  const rows = rowsOf(plans)
  const has = (plan, key) => plan.includes.some((entry) => keyOf(entry) === key)
  const tint = (plan) => (plan.badge ? TINT : '')
  return (
    <div className="fit-panel overflow-x-auto">
      <table className="w-full min-w-[40rem] border-collapse text-left">
        <thead>
          <tr className="align-bottom">
            <td className="p-5 sm:p-6" />
            {plans.map((plan, i) => (
              <th key={i} scope="col" className={`p-5 font-normal sm:p-6 ${tint(plan)}`}>
                {plan.badge ? <Text as="span" text={plan.badge} className="fit-tag fit-tag-solid mb-3" /> : null}
                <Span text={plan.name} className="fit-title block !text-xl" />
                {plan.line ? <P text={plan.line} className="fit-small mt-2" /> : null}
                <PlanPrice plan={plan} size="text-4xl" className="mt-3" />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.key} className="border-t border-border">
              <th scope="row" className="fit-copy p-4 font-normal !text-base sm:px-6">
                <Span text={row.entry} />
              </th>
              {plans.map((plan, i) => (
                <td key={i} className={`p-4 text-center sm:px-6 ${tint(plan)}`}>
                  {has(plan, row.key) ? (
                    <span role="img" aria-label={labels.included} className="inline-flex text-link">
                      <Glyph name="check" size={20} />
                    </span>
                  ) : (
                    <span role="img" aria-label={labels.notIncluded} className="inline-flex text-subtle">
                      <Dash />
                    </span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        {plans.some((plan) => plan.button) ? (
          <tfoot>
            <tr className="border-t border-border">
              <td className="p-5 sm:p-6" />
              {plans.map((plan, i) => (
                <td key={i} className={`p-5 sm:p-6 ${tint(plan)}`}>
                  {plan.button ? <Action link={plan.button} kind={plan.badge ? 'action' : 'quiet'} small className="w-full" /> : null}
                </td>
              ))}
            </tr>
          </tfoot>
        ) : null}
      </table>
    </div>
  )
}
