import { P } from '@uniweb/kit'
import Head from '../../components/Head.jsx'
import Photo from '../../components/Photo.jsx'
import Quote from './Quote.jsx'

// The quotes one under the other, beside the opening and the section's picture under it.
export default function Beside({ opening, quotes, note, photo }) {
  return (
    <div className="fit-wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
      <div>
        <Head {...opening} />
        {photo ? <Photo image={photo} lit className="mt-10 aspect-[4/5] max-h-[34rem]" /> : null}
      </div>
      <div>
        <ul className="space-y-10 lg:pt-4">
          {quotes.map((q) => (
            <li key={q.key} className="border-t border-border pt-8">
              <Quote q={q} />
            </li>
          ))}
        </ul>
        {note ? <P text={note} className="fit-small mt-10 max-w-2xl" /> : null}
      </div>
    </div>
  )
}
