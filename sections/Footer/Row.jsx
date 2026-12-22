import { P, Text } from '@uniweb/kit'
import ActionBar from '../../components/ActionBar.jsx'
import { Profiles } from '../../components/ContactGroups.jsx'
import { Fine, Languages, Legal } from './parts.jsx'
import { Img } from '../../components/Versions.jsx'

/**
 * The foot in a single row: the logo and the name, the legal pages, the languages and the profiles;
 * the sign-up under it, and the line about you and the small print below a rule. With no name and no
 * logo, the line and the small print take the name's place in the row, so a foot of a copyright line
 * and a profile or two is one slim row, as a page that keeps its foot on screen needs. `bar` keeps
 * the main action at the foot of a phone's screen.
 */
export default function Row({ name, line, logo, signUp, profiles, legal, fine, locales, labels, bar }) {
  const small = Boolean(fine.length || line)
  const inRow = !name && !logo
  return (
    <div className={bar ? 'fit-footroom' : ''}>
      <div className={`fit-wrap flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between ${inRow ? 'py-5' : 'py-10'}`}>
        {inRow ? (
          <div className="space-y-1">
            {line ? <P text={line} className="fit-small" /> : null}
            <Fine lines={fine} />
          </div>
        ) : (
          <div className="flex items-center gap-3">
            {logo ? <Img image={logo} alt="" className="h-8 w-auto" /> : null}
            {name ? <Text as="p" text={name} className="font-display text-xl [font-weight:var(--fit-brand-weight,var(--fit-heading-weight,700))] text-heading [text-transform:var(--fit-heading-case)]" /> : null}
          </div>
        )}
        <Legal links={legal} />
        <div className="flex flex-wrap items-center gap-6">
          <Languages locales={locales} label={labels.languages} />
          <Profiles links={profiles} label={labels.profiles} look="footer" />
        </div>
      </div>
      {/* The row keeps its sign-up, under the bar, when the site takes submissions. */}
      {signUp ? <div className="fit-wrap -mt-6 pb-8">{signUp}</div> : null}
      {small && !inRow ? (
        <div className="border-t border-border">
          <div className="fit-wrap flex flex-col gap-2 py-5 md:flex-row md:justify-between">
            {line ? <P text={line} className="fit-small" /> : null}
            <Fine lines={fine} />
          </div>
        </div>
      ) : null}
      {bar ? <ActionBar link={bar} /> : null}
    </div>
  )
}
