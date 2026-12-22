import { COLS as SHARED } from '../../components/Collection.jsx'
import Framed from './Framed.jsx'
import Shot, { Caption } from './Shot.jsx'

// The columns a collection takes, or one, narrower, for pictures one to a row.
const COLS = { 1: 'mx-auto max-w-3xl', ...SHARED }

// An even grid of `columns`, each picture with its caption under it.
export default function Grid({ head, opened, entries, block, labels, columns, note, action }) {
  return (
    <Framed head={head} note={note} action={action}>
      {entries.length ? (
        <div className={`grid gap-x-6 gap-y-10 ${COLS[columns] || COLS[3]} ${opened ? 'mt-12' : ''}`}>
          {entries.map((entry, i) => (
            <figure key={i}>
              <Shot entry={entry} block={block} labels={labels} className="aspect-[4/3]" />
              <Caption entry={entry} className="mt-4" />
            </figure>
          ))}
        </div>
      ) : null}
    </Framed>
  )
}
