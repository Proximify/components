import Picture, { hasPicture } from './Picture.jsx'
import Story from './Story.jsx'

/** The picture above the words, centred: a narrow one (`narrow`, a square or a round portrait) or wide. */
export default function Above({ story, picture, narrow = false }) {
  return (
    <div className="fit-wrap fit-band">
      {hasPicture(picture) ? <div className={`mx-auto mb-12 ${narrow ? 'max-w-xs' : 'max-w-4xl'}`}><Picture {...picture} /></div> : null}
      <Story {...story} center />
    </div>
  )
}
