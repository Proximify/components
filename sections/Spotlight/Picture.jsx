import { Icon, Visual } from '@uniweb/kit'
import Versions, { withVersion } from '../../components/Versions.jsx'

/** Whether there is a picture, a video or an icon to show. */
export const hasPicture = ({ media, icon }) => Boolean(media.length || icon)

/**
 * The picture or the video in its shape (`shape`, the aspect's classes), given the site's portrait
 * treatment when it is of a person; with none, the icon on a lit panel; with neither, nothing.
 */
export default function Picture({ media, block, icon, shape, person = false }) {
  if (media.length) {
    return (
      <div className={`fit-photo ${shape} w-full`}>
        <Versions picture={media}>
          {(shown, version) => <Visual media={shown} block={block} className={withVersion(`h-full w-full object-cover ${person ? 'fit-person' : ''}`, version)} />}
        </Versions>
      </div>
    )
  }
  if (icon) {
    return (
      <div className="fit-panel fit-glow fit-glow-floor flex aspect-square w-full items-center justify-center overflow-clip text-link">
        <Icon {...icon} size="96" />
      </div>
    )
  }
  return null
}
