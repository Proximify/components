import { H3, Icon, P, Span } from '@uniweb/kit'
import Action from '../../components/Action.jsx'
import Checklist from '../../components/Checklist.jsx'

// The points as a numbered index beside the section's heading, which stays in view on a wide screen
// while the index passes it. The stylesheet numbers them (`.fit-index`), in the numerals the
// foundation picks (`--fit-numerals`). A point's label, icon, points under it and link are drawn as
// in the numbered list; a picture has no place here.
export default function Indexed({ head, points, note, more }) {
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:sticky lg:top-[calc(var(--uw-sticky-top,0px)+2rem)] lg:col-span-5 lg:self-start xl:col-span-4">
        {head}
        <Action link={more} kind="go" className="mt-7" />
      </div>
      <div className="lg:col-span-7 xl:col-span-8">
        <ol className="fit-index">
          {points.map((point, i) => (
            <li key={i} className="grid gap-x-6 gap-y-2 border-t border-border py-7 first:border-t-0 first:pt-0 sm:grid-cols-[4.5rem_minmax(0,1fr)] sm:items-baseline">
              <span className="fit-numeral" aria-hidden="true" />
              <div className="min-w-0">
                {point.icon ? <Icon {...point.icon} size="22" className="mb-2 text-link" /> : null}
                {point.label ? <Span text={point.label} className="fit-label mb-1 block" /> : null}
                <H3 text={point.name} className="fit-title" />
                {point.lines.length ? <P text={point.lines} className="fit-copy mt-2.5" /> : null}
                <Checklist look="card" entries={point.checklist} className="mt-4" />
                <Action link={point.link} kind="go" className="mt-3" />
              </div>
            </li>
          ))}
        </ol>
        {note ? <P text={note} className="fit-small mt-6" /> : null}
      </div>
    </div>
  )
}
