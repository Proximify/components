import { P } from '@uniweb/kit'
import Head from '../../components/Head.jsx'
import Quote from './Quote.jsx'

// The quotes in a grid under the opening.
export default function Grid({ opening, quotes, note }) {
  return (
    <div className="fit-wrap">
      <Head {...opening} />
      <ul className="mt-12 grid gap-x-12 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {quotes.map((q) => (
          <li key={q.key} className="fit-edge pt-7">
            <Quote q={q} />
          </li>
        ))}
      </ul>
      {note ? <P text={note} className="fit-small mt-10 max-w-2xl" /> : null}
    </div>
  )
}
