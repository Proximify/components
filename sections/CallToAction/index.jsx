import { Actions } from '../../components/Action.jsx'
import Backdrop from '../../components/Backdrop.jsx'
import Checklist from '../../components/Checklist.jsx'
import Figures from '../../components/Figures.jsx'
import Photo from '../../components/Photo.jsx'
import Words from '../../components/Words.jsx'
import { checklistOf, figuresOf, firstPicture } from '../../utils/content.js'

// The ask after the content: a closing line and its action, in its words (components/Words.jsx,
// the closing's look) as a band, a card inside the page, centred, over a picture, or beside the
// button. A form is not one of its parts: the request form takes requests, as a section of its own
// that this one's button can lead to (`#section-<its id>`). Its band stays with its arrangement, not
// on the section's wrapper: the glow fills it, and the card and the words beside the button keep a
// tighter one.

const GLOW = { left: 'fit-glow', right: 'fit-glow fit-glow-right', floor: 'fit-glow fit-glow-floor', none: '' }

// The words, and what follows them: the checklist, the figures, the actions, a note.
function Closing({ label, heading, lede, note, checklist, figures, links, center = false }) {
  return (
    <Words look="closing" label={label} heading={heading} lede={lede} note={note} center={center}>
      <Checklist look="opening" entries={checklist} center={center} className="mt-7" />
      <Figures look="closing" entries={figures} center={center} />
      <Actions links={links} className={`mt-8 ${center ? 'justify-center' : ''}`} />
    </Words>
  )
}

export default function CallToAction({ content, params }) {
  const photo = firstPicture(content.images)
  const layout = params.layout || 'band'
  const glow = GLOW[params.glow] ?? GLOW.right
  const [lede, second, note] = content.paragraphs || []
  const checklist = checklistOf(content.lists?.[0])
  const links = (content.links || []).slice(0, 2)
  const closing = { label: content.pretitle, heading: content.title, lede: [lede, second], note, checklist, figures: figuresOf(content.items), links }

  if (layout === 'over' && photo) {
    return (
      <div className={`relative isolate ${glow} overflow-clip`}>
        <Backdrop picture={photo} even />
        <div className="fit-wrap fit-band">
          <Closing {...closing} center />
        </div>
      </div>
    )
  }

  if (layout === 'card') {
    return (
      <div className="fit-wrap fit-band-tight">
        <div className={`fit-panel fit-edge ${glow} overflow-clip p-8 sm:p-12 ${photo ? 'grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]' : ''}`}>
          <Closing {...closing} />
          {photo ? <Photo image={photo} className="aspect-[4/3]" /> : null}
        </div>
      </div>
    )
  }

  if (layout === 'beside') {
    return (
      <div className={`${glow} overflow-clip`}>
        <div className="fit-wrap fit-band-tight grid items-center gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          {/* Everything the other arrangements draw, so switching to it loses nothing: the words and
              the figures on one side, the checklist and the actions on the other. */}
          <Words look="split" label={content.pretitle} heading={content.title} lede={[lede, second]} note={note}>
            <Figures look="closing" entries={closing.figures} />
          </Words>
          <div className="lg:justify-self-end">
            <Checklist look="opening" entries={checklist} className="mb-7" />
            <Actions links={links} />
          </div>
        </div>
      </div>
    )
  }

  if (layout === 'centered') {
    return (
      <div className={`${glow} overflow-clip`}>
        <div className="fit-wrap fit-band">
          <Closing {...closing} center />
        </div>
      </div>
    )
  }

  return (
    <div className={`${glow} overflow-clip`}>
      <div className={`fit-wrap fit-band grid items-center gap-10 ${photo ? 'lg:grid-cols-2 lg:gap-16' : ''}`}>
        <Closing {...closing} />
        {photo ? <Photo image={photo} lit ratio="4 / 3" className="fit-edge" /> : null}
      </div>
    </div>
  )
}
