import Backdrop from '../../components/Backdrop.jsx'
import Story from './Story.jsx'

/** The words over the picture (`backdrop`), which fills the section, padding and all. */
export default function Over({ story, backdrop, person = false }) {
  return (
    <div className="relative isolate overflow-clip">
      <Backdrop picture={backdrop} className={person ? 'fit-person' : ''} />
      <div className="fit-wrap fit-band">
        <Story {...story} />
      </div>
    </div>
  )
}
