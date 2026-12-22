import { CELL } from './cells.js'

// Stacked in two columns: an empty wrapper is hidden, and so is a column with nothing left in it,
// whose share the other then takes. (`:empty`, because one `:has()` cannot hold another.)
const DROP_EMPTY_STACKED = '[&>div:empty]:hidden [&:not(:has(>div:not(:empty)))]:hidden'

/**
 * Two columns, side by side from a tablet up, each a stack of sections (`first`, `second`, the
 * sections drawn), at their shares of the row (`shares`, two numbers), `gap` apart. Columns and
 * cells are as tall as their row, so a section set to stick stays in view within it.
 */
export default function Stacks({ first, second, shares, gap }) {
  return (
    <div className={`flex flex-col md:flex-row ${gap}`}>
      <div className={`flex min-w-0 flex-col md:flex-[var(--share)_1_0%] ${gap} ${CELL} ${DROP_EMPTY_STACKED}`} style={{ '--share': shares[0] }}>
        {first}
      </div>
      <div className={`flex min-w-0 flex-col md:flex-[var(--share)_1_0%] ${gap} ${CELL} ${DROP_EMPTY_STACKED}`} style={{ '--share': shares[1] }}>
        {second}
      </div>
    </div>
  )
}
