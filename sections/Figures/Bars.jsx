import { Icon, P, Span } from '@uniweb/kit'
import { wordsOf } from '../../components/Say.jsx'

// The figures as bars, to compare them: what each counts with its figure at the end of the line, a
// bar as long as its part, and a line about it under the bar. When every figure is a share, such as
// 38%, each bar fills that much of its track; otherwise each fills its part of the largest. A figure
// with no number in it has no bar. The list keeps to a reading width, since a bar across a wide screen
// is hard to hold against the one under it; in a column, it fills the column.

// A magnitude written after a number, where no other letter follows it: 800k, $2.4M, 1.2 bn, 3 Md$.
const MAGNITUDES = { k: 1e3, K: 1e3, M: 1e6, B: 1e9, bn: 1e9, Md: 1e9 }

/**
 * The number a figure is written with, or null: 38%, 1,200, 1 200, 4.5 hr, 3,5, $2.4M. A comma
 * before three digits separates thousands, any other comma is a decimal point.
 */
export function amountOf(figure) {
  const text = String(wordsOf(figure) ?? '').replace(/(\d)[\s  ](?=\d{3}(?!\d))/g, '$1')
  const found = text.match(/\d[\d,.]*/)
  if (!found) return null
  const written = found[0].replace(/[.,]$/, '')
  const digits = /^\d{1,3}(,\d{3})+(\.\d+)?$/.test(written) ? written.replaceAll(',', '') : written.replace(',', '.')
  const after = text.slice(found.index + found[0].length).match(/^[\s  ]?(bn|Md|[kKMB])(?![a-zA-Z])/)
  const value = Number.parseFloat(digits) * (after ? MAGNITUDES[after[1]] : 1)
  return Number.isFinite(value) ? { value, share: text.includes('%') } : null
}

/** Each figure's bar, as a percentage of its track, or null for a figure with no number. */
export function barsOf(figures) {
  const amounts = figures.map((entry) => amountOf(entry.figure))
  const known = amounts.filter(Boolean)
  const shares = known.length > 0 && known.every((amount) => amount.share)
  const largest = Math.max(0, ...known.map((amount) => amount.value))
  return amounts.map((amount) => {
    if (!amount) return null
    const part = shares ? amount.value : largest > 0 ? (amount.value / largest) * 100 : 0
    return Math.max(0, Math.min(100, part))
  })
}

export default function Bars({ head, opened, figures, note }) {
  const bars = barsOf(figures)
  return (
    <div className="fit-wrap">
      {head}
      <dl className={`max-w-3xl space-y-7 ${opened ? 'mt-12' : ''}`}>
        {/* Each figure is a group of the list, which holds only its term and its descriptions: what
            it counts and its figure on one line, and its bar and its note each across both. */}
        {figures.map((entry, i) => (
          <div key={i} className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6">
            <dt className="flex min-w-0 items-baseline gap-2.5">
              {entry.icon ? <Icon {...entry.icon} size="18" className="shrink-0 self-center text-link" /> : null}
              <Span text={entry.label} className="font-medium text-heading" />
            </dt>
            <dd>
              <Span text={entry.figure} className="fit-figure block text-xl tabular-nums !text-[color:var(--link)]" />
            </dd>
            {bars[i] != null ? (
              <dd aria-hidden="true" className="col-span-2 mt-2.5 h-1 bg-border">
                <div className="h-full bg-link" style={{ width: `${bars[i]}%` }} />
              </dd>
            ) : null}
            {entry.note ? (
              <dd className="col-span-2 mt-2">
                <P text={entry.note} className="fit-small" />
              </dd>
            ) : null}
          </div>
        ))}
      </dl>
      {note ? <P text={note} className="fit-small mt-8 max-w-3xl" /> : null}
    </div>
  )
}
