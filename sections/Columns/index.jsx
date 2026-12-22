import { ChildBlocks, ChildGrid } from '@uniweb/kit'
import Head from '../../components/Head.jsx'
import { CELL } from './cells.js'
import Stacks from './Stacks.jsx'

// The sections inside this one, side by side. The front desk reads the heading and the sections
// nested in it, and lays them out: in the columns the section's `grid:` key picks (`3`, `'60/40'`),
// with kit's ChildGrid, one column on a phone; or, with `firstColumn`, that many stacked in a first
// column and the rest in a second (Stacks.jsx). Each section is rendered as a section, so its own
// theme and background apply, and takes the columns' spacing instead of its own: its cell sets what
// its band and width read (cells.js), and its classes stay as its type wrote them.
//
// A section inside that draws nothing — a form on a site that takes no submissions, a notice past
// its date — gives up its place, in the page as built and in the browser alike. Each section comes
// in a wrapper of its own (its id, theme and background), and a wrapper that holds nothing is a
// section that drew nothing: its cell is hidden, and in a single row the sections left share the
// row equally, so a form's empty half goes to the details beside it. A section with a background
// still draws it, and keeps its place. With nothing left and no heading, the section shows nothing.

// The space between follows the site's spacing (`density`), as a section's own band does.
const GAP = {
  narrow: 'gap-[calc(var(--fit-space)*0.35)]',
  medium: 'gap-[calc(var(--fit-space)*0.5)]',
  wide: 'gap-[calc(var(--fit-space)*0.75)]',
}

// A cell (`div`) holds a section's wrapper, which holds what the section drew: a cell whose wrapper
// is empty is hidden. When one is, a single row's cells become as many equal columns as are left,
// from the width at which the chosen layout applies — `md` for two columns, `lg` for more, since
// kit's ChildGrid shows two equal columns at `md`, where the hidden cell's place is simply taken.
// (`:empty`, because one `:has()` cannot hold another.)
const DROP_EMPTY = '[&>div:has(>:empty)]:hidden'
const SHARE_ROW = {
  md: 'md:[&:has(>div>:empty)]:grid-cols-none md:[&:has(>div>:empty)]:grid-flow-col md:[&:has(>div>:empty)]:auto-cols-fr',
  lg: 'lg:[&:has(>div>:empty)]:grid-cols-none lg:[&:has(>div>:empty)]:grid-flow-col lg:[&:has(>div>:empty)]:auto-cols-fr',
}

// The two columns' shares when sections stack: the parts of a two-column `grid:` ('60/40' → 60
// and 40, relative as @uniweb/schemas/grid reads them), else equal.
function shares(grid) {
  const parts = typeof grid === 'string' ? grid.split('/').map((part) => Number(part.trim())) : []
  return parts.length === 2 && parts.every((part) => part > 0) ? parts : [1, 1]
}

// How many columns a `grid:` makes, as @uniweb/schemas/grid reads it (`3` three, `'60/40'` two),
// and two, the layout the section falls back to, when it is not one.
function columnsOf(grid) {
  const text = typeof grid === 'number' ? String(grid) : typeof grid === 'string' ? grid.trim() : ''
  if (/^\d+$/.test(text) && Number(text) > 0) return Number(text)
  const parts = text.split('/').map((part) => part.trim())
  return parts.length > 1 && parts.every((part) => /^\d+(\.\d+)?$/.test(part) && Number(part) > 0) ? parts.length : 2
}

export default function Columns({ content, params, block }) {
  const children = block.childBlocks || []
  const gap = GAP[params.gap] || GAP.wide
  const split = Math.max(0, parseInt(params.firstColumn, 10) || 0)
  const named = Boolean(content.pretitle || content.title || content.paragraphs[0])
  const head = named ? <Head pretitle={content.pretitle} title={content.title} lede={content.paragraphs[0]} className="mb-12" /> : null

  if (!children.length) return head ? <div className="fit-wrap">{head}</div> : null

  if (split > 0 && split < children.length) {
    return (
      <div className="fit-wrap">
        {head}
        <Stacks
          first={<ChildBlocks blocks={children.slice(0, split)} wrapAs="div" />}
          second={<ChildBlocks blocks={children.slice(split)} wrapAs="div" />}
          shares={shares(block.grid)}
          gap={gap}
        />
      </div>
    )
  }

  // One row when the sections fit in the layout's columns: then an empty one's column goes to the rest.
  const columns = columnsOf(block.grid)
  const share = children.length <= columns ? SHARE_ROW[columns <= 2 ? 'md' : 'lg'] : ''
  return (
    <div className="fit-wrap">
      {head}
      <ChildGrid from={block} fallback={2} className={`${gap} ${DROP_EMPTY} ${share}`} cellClassName={CELL} />
    </div>
  )
}

// The section's band, on its wrapper (styles.css § Page frame). It shows nothing when the section
// holds no heading and none of its sections drew anything: a section's wrapper holds the columns'
// box (`fit-wrap`), which holds the heading or the row of columns, whose cells or columns hold each
// section's wrapper.
Columns.className = 'fit-band [&:not(:has(>div>header)):not(:has(>div>div>div>div:not(:empty)))]:hidden'
