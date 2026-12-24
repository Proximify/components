import { H3, P } from '@uniweb/kit'
import Action from '../../components/Action.jsx'
import Checklist from '../../components/Checklist.jsx'

// One side: its name, a line or two, and its points, each crossed out, or ticked on yours (`ours`),
// whose name takes the link's colour, and which the foundation's line and the site's glow set apart
// further. A side is `{ name, lines, points }`, its words the author's.
function Side({ side, ours = false }) {
  return (
    <div className={`fit-panel p-7 sm:p-9 ${ours ? 'fit-edge fit-glow fit-glow-floor overflow-clip' : ''}`}>
      <H3 text={side.name} className={`fit-headline !text-[2rem] ${ours ? '!text-[color:var(--link)]' : ''}`} />
      {side.lines.length ? <P text={side.lines} className="fit-copy mt-4" /> : null}
      <Checklist look="compare" entries={side.points} tick={ours ? 'check' : 'close'} tickClassName={ours ? 'text-link' : 'text-subtle'} className="mt-5" />
    </div>
  )
}

// The two sides under the opening, what you are compared with first (`other`), then yours (`ours`),
// and a note and a link under them: side by side from a tablet up, or one above the other
// (`stacked`) at a reading width, where a side with long points reads better.
export default function Sides({ head, other, ours, note, more, stacked = false }) {
  return (
    <>
      {head}
      <div className={`mt-12 grid gap-6 ${stacked ? 'max-w-3xl' : 'md:grid-cols-2'}`}>
        {other ? <Side side={other} /> : null}
        {ours ? <Side side={ours} ours /> : null}
      </div>
      {note ? <P text={note} className="fit-small mt-8 max-w-3xl" /> : null}
      <Action link={more} kind="go" className="mt-7" />
    </>
  )
}
