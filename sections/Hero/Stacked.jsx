import { Visual } from '@uniweb/kit'
import { PAD } from './frame.js'
import Opening from './Opening.jsx'
import Versions, { withVersion } from '../../components/Versions.jsx'

/** The words, then the picture or the video under them, as wide as the page. */
export default function Stacked({ opening, media, block, display, center, glow, focus }) {
  return (
    <div className={`${glow} overflow-clip`}>
      <div className={`fit-wrap ${display ? PAD.display : PAD.page}`}>
        <div className="max-w-4xl" style={center ? { marginInline: 'auto' } : undefined}>
          <Opening {...opening} display={display} center={center} />
        </div>
        <div className="fit-photo mt-12 aspect-[16/8] w-full sm:mt-16">
          <Versions picture={media}>
            {(shown, version) => <Visual media={shown} block={block} className={withVersion('h-full w-full object-cover', version)} style={{ objectPosition: focus }} />}
          </Versions>
        </div>
      </div>
    </div>
  )
}
