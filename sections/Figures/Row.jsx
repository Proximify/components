import { P } from '@uniweb/kit'
import FigureSet from '../../components/Figures.jsx'
import { colsFor } from './columns.js'

// The figures in a row under the opening, a rule between them once they stand on one line; six
// stand two lines of three.
export default function Row({ head, opened, figures, large, note }) {
  const ruled = figures.length <= 5
  return (
    <div className="fit-wrap">
      {head}
      <div className={`grid gap-y-10 sm:gap-x-8 ${ruled ? 'lg:gap-x-0' : 'lg:gap-x-12'} ${colsFor(figures.length)} ${opened ? 'mt-12' : ''}`}>
        <FigureSet look="stats" entries={figures} large={large} itemClassName={ruled ? 'lg:border-l lg:border-border lg:px-8 lg:first:border-l-0 lg:first:pl-0' : ''} />
      </div>
      {note ? <P text={note} className="fit-small mt-10 max-w-3xl" /> : null}
    </div>
  )
}
