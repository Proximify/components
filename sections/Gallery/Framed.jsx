import { P } from '@uniweb/kit'
import Action from '../../components/Action.jsx'

// The pictures under the opening, then the note and the action: the frame of the grid, the mixed
// sizes and the one large picture.
export default function Framed({ head, note, action, children }) {
  return (
    <div className="fit-wrap">
      {head}
      {children}
      {note ? <P text={note} className="fit-small mt-8 max-w-3xl" /> : null}
      {action ? <Action link={action} arrow className="mt-10" /> : null}
    </div>
  )
}
