import Picture, { hasPicture } from './Picture.jsx'
import Story from './Story.jsx'

/**
 * The picture on the left of the words, or on their right (`pictureRight`). With neither a picture nor
 * an icon, the words stand alone at a reading width, rather than beside an empty column.
 */
export default function Beside({ story, picture, pictureRight = false }) {
  if (!hasPicture(picture)) {
    return (
      <div className="fit-wrap fit-band">
        <div className="max-w-3xl">
          <Story {...story} />
        </div>
      </div>
    )
  }
  return (
    <div className={`fit-wrap fit-band grid items-center gap-10 lg:gap-20 ${pictureRight ? 'md:grid-cols-[1fr_minmax(0,26rem)]' : 'md:grid-cols-[minmax(0,26rem)_1fr]'}`}>
      <div className={pictureRight ? 'md:order-2' : ''}><Picture {...picture} /></div>
      <Story {...story} />
    </div>
  )
}
