import { H3, Icon, P, Span } from '@uniweb/kit'
import Action from '../../components/Action.jsx'
import Checklist from '../../components/Checklist.jsx'
import Photo from '../../components/Photo.jsx'

// The points numbered down a column under the opening, beside the section's picture when it has
// one (`left` puts the picture on the left). A point's icon, when it has one, stands over its name.
export default function Numbered({ head, points, note, more, picture, left = false }) {
  return (
    <div className={`grid gap-12 ${picture ? 'lg:grid-cols-[1fr_0.85fr] lg:gap-20' : ''}`}>
      <div className={picture && left ? 'lg:order-2' : ''}>
        {head}
        <ol className="mt-10">
          {points.map((point, i) => (
            <li key={i} className="flex gap-6 border-t border-border py-6 last:border-b">
              <span className="fit-figure w-12 shrink-0 text-5xl !text-[color:var(--link)]" aria-hidden="true">{i + 1}</span>
              <div>
                {point.icon ? <Icon {...point.icon} size="22" className="mb-2 text-link" /> : null}
                {point.label ? <Span text={point.label} className="fit-label mb-1 block" /> : null}
                <H3 text={point.name} className="fit-title" />
                {point.lines.length ? <P text={point.lines} className="fit-copy mt-2" /> : null}
                <Checklist look="card" entries={point.checklist} className="mt-4" />
                <Action link={point.link} kind="go" className="mt-3" />
              </div>
            </li>
          ))}
        </ol>
        {note ? <P text={note} className="fit-small mt-6" /> : null}
        <Action link={more} kind="go" className="mt-7" />
      </div>
      {picture ? <Photo image={picture} lit className="fit-edge min-h-[24rem] self-stretch" /> : null}
    </div>
  )
}
