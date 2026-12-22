import { useState } from 'react'
import { stripTags } from '@uniweb/kit'
import { fill } from '../../utils/words.js'
import Framed from './Framed.jsx'
import Shot, { Caption, isPair } from './Shot.jsx'
import Versions, { withVersion } from '../../components/Versions.jsx'

// A small picture of an entry: its picture, a video's poster, or a sign that it plays.
function Thumb({ shot }) {
  const src = shot.kind === 'image' ? shot.url : shot.poster
  if (src) {
    return (
      <Versions picture={shot.kind === 'image' ? shot : { url: src }}>
        {(shown, version) => <img src={shown.url} alt="" loading="lazy" decoding="async" className={withVersion('block aspect-square w-full object-cover', version)} />}
      </Versions>
    )
  }
  return (
    <span aria-hidden="true" className="flex aspect-square w-full items-center justify-center bg-muted text-heading">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" focusable="false">
        <path d="M8 5.5v13l10.5-6.5Z" />
      </svg>
    </span>
  )
}

// One large picture, the others under it as small ones that bring theirs up, each named by its
// caption, its alt text, or `labels.picture`.
export default function Feature({ head, opened, entries, block, labels, note, action }) {
  const [current, setCurrent] = useState(0)
  const entry = entries[current] || entries[0]
  return (
    <Framed head={head} note={note} action={action}>
      {entries.length ? (
        <div className={opened ? 'mt-12' : ''}>
          <figure>
            <Shot key={current} entry={entry} block={block} labels={labels} className="aspect-[16/9]" />
            <Caption entry={entry} className="mt-4 min-h-12" />
          </figure>
          {entries.length > 1 ? (
            <ul className="mt-6 grid grid-cols-4 gap-3 sm:grid-cols-6 lg:grid-cols-8">
              {entries.map((other, i) => {
                const shot = isPair(other) ? other.media[1] : other.media[0]
                const name = stripTags(other.title || '') || shot.alt || fill(labels.picture, { n: i + 1, count: entries.length })
                const on = i === current
                return (
                  <li key={i}>
                    <button
                      type="button"
                      onClick={() => setCurrent(i)}
                      aria-label={name}
                      aria-current={on ? 'true' : undefined}
                      className={`block w-full overflow-clip rounded-[var(--fit-radius-sm)] border-2 transition-opacity ${on ? 'border-[color:var(--link)]' : 'border-transparent opacity-70 hover:opacity-100'}`}
                    >
                      <Thumb shot={shot} />
                    </button>
                  </li>
                )
              })}
            </ul>
          ) : null}
        </div>
      ) : null}
    </Framed>
  )
}
