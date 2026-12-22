import { H2, P, Text } from '@uniweb/kit'
import Action from '../../components/Action.jsx'
import ActionBar from '../../components/ActionBar.jsx'
import { Profiles } from '../../components/ContactGroups.jsx'
import { Fine, Languages, Legal, LinkColumns } from './parts.jsx'
import { Img } from '../../components/Versions.jsx'

/**
 * The foot as columns of links beside the name, its line, a sign-up and the profiles, over a row of
 * the legal pages, the small print and the languages. With `band`, a closing band above them takes
 * the label, the name or closing line, the line about you and the main action (`band.action`).
 * `bar` keeps the main action at the foot of a phone's screen.
 */
export default function WithColumns({ band, label, name, line, logo, signUp, profiles, columns, legal, fine, locales, labels, bar }) {
  return (
    <div className={`fit-glow fit-glow-floor fit-glow-soft overflow-clip ${bar ? 'fit-footroom' : ''}`}>
      {band ? (
        <div className="border-b border-border">
          <div className="fit-wrap grid items-end gap-8 py-16 lg:grid-cols-[1.4fr_1fr] lg:py-20">
            <div>
              {label ? <Text as="p" text={label} className="fit-label mb-4" /> : null}
              {name ? <H2 text={name} className="fit-display-page" /> : null}
            </div>
            <div className="lg:justify-self-end">
              {line ? <P text={line} className="fit-lede max-w-md" /> : null}
              {band.action ? <Action link={band.action} arrow className="mt-6" /> : null}
            </div>
          </div>
        </div>
      ) : null}

      <div className={`fit-wrap grid gap-12 py-16 ${band ? 'lg:grid-cols-[1fr_2fr]' : 'lg:grid-cols-[1.1fr_2fr]'} lg:gap-20`}>
        <div>
          {logo ? <Img image={logo} alt="" className="mb-5 h-10 w-auto" /> : null}
          {band ? null : (
            <>
              {label ? <Text as="p" text={label} className="fit-label mb-4" /> : null}
              {name ? <H2 text={name} className="fit-headline" /> : null}
              <span className="fit-bar mt-6" aria-hidden="true" />
              {line ? <P text={line} className="fit-copy mt-6 max-w-md" /> : null}
            </>
          )}
          {signUp}
          <div className="mt-8"><Profiles links={profiles} label={labels.profiles} look="footer" /></div>
        </div>
        <LinkColumns columns={columns} />
      </div>

      <div className="border-t border-border">
        <div className="fit-wrap flex flex-col gap-4 py-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-3">
            <Legal links={legal} />
            <Fine lines={fine} />
          </div>
          <Languages locales={locales} label={labels.languages} />
        </div>
      </div>

      {bar ? <ActionBar link={bar} /> : null}
    </div>
  )
}
