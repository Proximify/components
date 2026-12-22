import { P } from '@uniweb/kit'
import FigureSet from '../../components/Figures.jsx'
import { colsFor } from './columns.js'

// The figures in a grid of cards under the opening.
export default function Grid({ head, opened, figures, large, note }) {
  return (
    <div className="fit-wrap">
      {head}
      <div className={`grid gap-6 ${colsFor(figures.length)} ${opened ? 'mt-12' : ''}`}>
        <FigureSet look="stats" entries={figures} large={large} itemClassName="fit-panel fit-edge p-7 sm:p-8" />
      </div>
      {note ? <P text={note} className="fit-small mt-10 max-w-3xl" /> : null}
    </div>
  )
}
