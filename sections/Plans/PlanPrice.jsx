import { Span } from '@uniweb/kit'

// A plan's price, set large, and the line under it, such as how often.
export default function PlanPrice({ plan, size = 'text-5xl', className = '' }) {
  if (!plan.price && !plan.per) return null
  return (
    <div className={className}>
      {plan.price ? <Span text={plan.price} className={`fit-figure block !whitespace-normal ${size}`} /> : null}
      {plan.per ? <Span text={plan.per} className="fit-small mt-2 block" /> : null}
    </div>
  )
}
