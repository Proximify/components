import { P } from '@uniweb/kit'
import Action from '../../components/Action.jsx'

// The steps under the opening, a note under them and the action at the end: the frame of the
// numbered steps and of the milestones.
export default function Stacked({ head, note, action, children }) {
  return (
    <div className="fit-wrap">
      {head}
      {children}
      {note ? <P text={note} className="fit-small mt-6 max-w-2xl" /> : null}
      {action ? <Action link={action} arrow className="mt-10" /> : null}
    </div>
  )
}
