import Backdrop from '../../components/Backdrop.jsx'
import { PAD } from './frame.js'
import Opening from './Opening.jsx'

/** The words over the picture, which fills the section and fades into it under them. */
export default function Over({ opening, picture, display, center, glow, focus }) {
  return (
    <div className={`relative isolate ${glow} fit-glow-breathe overflow-clip`}>
      <Backdrop picture={picture} even={center} eager position={focus} />
      <div className={`fit-wrap ${display ? PAD.display : PAD.page}`}>
        <div className={display ? 'max-w-5xl' : 'max-w-4xl'} style={center ? { marginInline: 'auto' } : undefined}>
          <Opening {...opening} display={display} center={center} />
        </div>
      </div>
    </div>
  )
}
