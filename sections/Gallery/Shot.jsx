import { Enlargeable, P, Span, Visual, stripTags } from '@uniweb/kit'
import BeforeAfter from '../../components/BeforeAfter.jsx'
import Versions, { withVersion } from '../../components/Versions.jsx'

// What every arrangement draws of an entry. An entry is `{ media, title, line }`: its pictures or
// its video, its caption and its line, the caption and line the author's.

/** Two pictures of the same shot: the before, then the after. */
export const isPair = (entry) => entry.media.length > 1 && entry.media[0].kind === 'image' && entry.media[1].kind === 'image'

// One picture, which opens larger when a visitor asks; a video plays where it sits.
function Picture({ media, block, className = '' }) {
  if (media.kind === 'video') {
    return (
      <div className={`fit-photo ${className}`}>
        <Visual media={media} block={block} className="h-full w-full object-cover" />
      </div>
    )
  }
  // A picture with a dark version is two, each in a box of its own, so the one shown is the one that opens.
  return (
    <Versions picture={media}>
      {(shown, version) => (
        <Enlargeable className={withVersion(`fit-photo ${className}`, version)}>
          <img src={shown.url} alt={shown.alt || ''} width={shown.width} height={shown.height} loading="lazy" decoding="async" />
        </Enlargeable>
      )}
    </Versions>
  )
}

/** What an entry shows: its picture, or its before and after with the divider (`corners`, `grip`: BeforeAfter's). */
export default function Shot({ entry, block, labels, className = '', corners, grip }) {
  if (isPair(entry)) {
    return <BeforeAfter before={entry.media[0]} after={entry.media[1]} labels={labels} name={stripTags(entry.title || '')} className={className} corners={corners} grip={grip} />
  }
  return <Picture media={entry.media[0]} block={block} className={className} />
}

/** An entry's caption and its line, under its picture. */
export function Caption({ entry, className = '' }) {
  if (!entry.title && !entry.line) return null
  return (
    <figcaption className={className}>
      {entry.title ? <Span text={entry.title} className="block font-bold text-heading" /> : null}
      {entry.line ? <P text={entry.line} className="fit-small mt-1" /> : null}
    </figcaption>
  )
}
