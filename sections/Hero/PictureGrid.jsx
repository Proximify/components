import { PAD } from './frame.js'
import Opening from './Opening.jsx'
import { Img } from '../../components/Versions.jsx'

/** The words beside a grid of up to four pictures, on its left, or on its right (`pictureLeft`). */
export default function PictureGrid({ opening, pictures, display, pictureLeft, glow }) {
  return (
    <div className={`${glow} overflow-clip`}>
      <div className={`fit-wrap grid items-center gap-10 ${display ? PAD.display : PAD.page} lg:grid-cols-[1fr_1.05fr] lg:gap-16`}>
        <div className={pictureLeft ? 'lg:order-2' : ''}>
          <Opening {...opening} display={display} />
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {pictures.map((image, i) => (
            <div key={i} className={`fit-photo ${pictures.length === 3 && i === 0 ? 'row-span-2 aspect-auto' : 'aspect-[4/5]'} ${i % 2 === 1 && pictures.length > 2 ? 'sm:translate-y-8' : ''}`}>
              <Img image={image} loading={i < 2 ? 'eager' : 'lazy'} decoding="async" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
