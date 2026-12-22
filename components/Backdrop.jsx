import { Img } from './Versions.jsx'

// A picture behind a section's words, fading into the section so the words read on it (styles.css
// `.fit-backdrop`): one copy for every opening, closing or spotlight that lays its words over its
// picture. `even` fades it evenly, for words centred over it; `eager` loads it first, for the opening
// of a page; `position` is what to keep in view when it is cropped. It lies under the words of the
// box it is in, which is positioned and isolated. A picture with a dark version lies behind them in
// its two versions, each where it belongs (Versions.jsx).
export default function Backdrop({ picture, alt, even = false, eager = false, position, className }) {
  if (!picture?.url) return null
  return (
    <div className={`fit-backdrop ${even ? 'fit-backdrop-even' : ''}`}>
      <Img
        image={picture}
        alt={alt}
        {...(eager ? { fetchPriority: 'high' } : { loading: 'lazy' })}
        decoding="async"
        className={className}
        style={position ? { objectPosition: position } : undefined}
      />
    </div>
  )
}
