import { PAD } from './frame.js'
import Opening from './Opening.jsx'

/** The words alone, in the light of the section's glow. */
export default function Alone({ opening, display, center, glow }) {
  return (
    <div className={`${glow} fit-glow-breathe overflow-clip`}>
      <div className={`fit-wrap ${display ? PAD.display : PAD.page}`}>
        <div className={display ? 'max-w-5xl' : 'max-w-4xl'} style={center ? { marginInline: 'auto' } : undefined}>
          <Opening {...opening} display={display} center={center} />
        </div>
      </div>
    </div>
  )
}
