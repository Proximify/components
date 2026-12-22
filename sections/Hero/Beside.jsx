import { Visual } from '@uniweb/kit'
import { PAD } from './frame.js'
import Opening from './Opening.jsx'
import Versions, { withVersion } from '../../components/Versions.jsx'

/** The words beside the picture or the video, on its left, or on its right (`pictureLeft`). */
export default function Beside({ opening, media, block, display, pictureLeft, glow, focus }) {
  return (
    <div className={`${glow} overflow-clip`}>
      <div className={`fit-wrap grid items-center gap-10 ${display ? PAD.display : PAD.page} lg:grid-cols-2 lg:gap-16`}>
        <div className={pictureLeft ? 'lg:order-2' : ''}>
          <Opening {...opening} display={display} />
        </div>
        <div className="fit-photo aspect-[4/5] max-h-[38rem] w-full sm:aspect-[4/3] lg:aspect-[4/5]">
          <Versions picture={media}>
            {(shown, version) => <Visual media={shown} block={block} className={withVersion('h-full w-full object-cover', version)} style={{ objectPosition: focus }} />}
          </Versions>
        </div>
      </div>
    </div>
  )
}
