import { Img } from './Versions.jsx'

// A picture, sized so the page never jumps while it loads, with its dark version where it has one
// (Versions.jsx). `person` gives it the site's portrait treatment; `lit` lays the light of the room
// across its foot.
export default function Photo({ image, src, alt, className = '', imgClassName = '', lit = false, person = false, eager = false, ratio, position }) {
  const picture = src ? { url: src, width: image?.width, height: image?.height, alt: image?.alt } : image
  if (!picture?.url) return null
  return (
    <div className={`fit-photo ${lit ? 'fit-photo-lit' : ''} ${className}`} style={ratio ? { aspectRatio: ratio } : undefined}>
      <Img
        image={picture}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
        decoding="async"
        className={`${person ? 'fit-person' : ''} ${imgClassName}`.trim()}
        style={position ? { objectPosition: position } : undefined}
      />
    </div>
  )
}
