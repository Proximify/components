import { P } from '@uniweb/kit'
import FigureSet from '../../components/Figures.jsx'

// The figures between two rules, as in a ledger: each over a small label naming what it counts and a
// line about it, two to a row on a phone and all in one row from a wide screen.
const COLS = { 1: '', 2: 'grid-cols-2', 3: 'grid-cols-2 sm:grid-cols-3', 4: 'grid-cols-2 lg:grid-cols-4', 5: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5', 6: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6' }

export default function Ledger({ head, opened, figures, large, note }) {
  return (
    <div className="fit-wrap">
      {head}
      <FigureSet look="ledger" entries={figures} large={large} className={`${COLS[Math.min(figures.length, 6)] || ''} ${opened ? 'mt-12' : ''}`} />
      {note ? <P text={note} className="fit-small mt-8 max-w-3xl" /> : null}
    </div>
  )
}
