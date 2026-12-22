import { P, Visual } from '@uniweb/kit'
import FigureSet from '../../components/Figures.jsx'
import Photo from '../../components/Photo.jsx'

// The figures two to a row beside a picture (`right` puts it on the right): an image with the light
// across its foot, or a video.
export default function Beside({ head, opened, figures, large, note, media, block, right = false }) {
  return (
    <div className="fit-wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
      <div className={right ? 'lg:order-2' : ''}>
        {media.kind === 'image' ? (
          <Photo image={media} lit className="aspect-[4/3] lg:aspect-[4/5]" />
        ) : (
          <div className="fit-photo aspect-[4/3] lg:aspect-[4/5]">
            <Visual media={media} block={block} className="h-full w-full object-cover" />
          </div>
        )}
      </div>
      <div>
        {head}
        <div className={`grid gap-x-10 gap-y-10 sm:grid-cols-2 ${opened ? 'mt-12' : ''}`}>
          <FigureSet look="stats" entries={figures} large={large} itemClassName="border-t border-border pt-6" />
        </div>
        {note ? <P text={note} className="fit-small mt-10 max-w-3xl" /> : null}
      </div>
    </div>
  )
}
