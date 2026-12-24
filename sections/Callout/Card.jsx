import { H2, Icon, P, Text } from '@uniweb/kit'
import Action, { Actions } from '../../components/Action.jsx'
import Checklist from '../../components/Checklist.jsx'
import { Boxes, Tags } from './lists.jsx'

// The card in each colour: its surface and border, the edge along its top, and the colour of its
// marks (the icon, the checklist's ticks). The plain card's top has the foundation's line, where it
// draws one (`--fit-edge`), as the other highlighted panels do; the others take the theme's amber or red.
const TONES = {
  plain: { box: 'fit-edge', edge: '', mark: 'text-link', tile: 'bg-muted' },
  important: { box: 'border-warning/50 bg-warning-subtle', edge: 'bg-warning', mark: 'text-warning', tile: 'bg-section' },
  urgent: { box: 'border-error/50 bg-error-subtle', edge: 'bg-error', mark: 'text-error', tile: 'bg-section' },
}

function Links({ links, buttons }) {
  if (!links.length) return null
  if (buttons) return <Actions links={links} className="mt-8" />
  return (
    <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
      {links.map((link, i) => <Action key={`${link.href}-${i}`} link={link} kind="go" />)}
    </div>
  )
}

/**
 * A highlighted note on a card: a label, a heading with its icon beside it or on a tile above it
 * (`badge`), a line under it, a line or a few, a list — a checklist, small boxes or tags (`list`) —
 * and a link or two, as links with an arrow or as buttons (`buttons`). As wide as the box it is in,
 * or as a reading column, centred (`reading`).
 *
 * Its box is the page's width, as a section's; in a column of Columns, or in the text it is placed
 * in, it is that column's, as the column sets (`--fit-width`, `--fit-gutter`). It is never prose,
 * where it sits inside a text.
 */
export default function Card({ tone, label, heading, subtitle, paragraphs, icon, badge, entries, list, columns, links, buttons, reading }) {
  const look = TONES[tone] || TONES.plain
  return (
    <div className="fit-wrap not-prose h-full">
      <div className={`h-full ${reading ? 'mx-auto max-w-[44rem]' : ''}`}>
        <div className={`fit-panel relative flex h-full flex-col overflow-clip p-7 sm:p-9 ${look.box}`}>
          {look.edge ? <span className={`absolute inset-x-0 top-0 h-[3px] ${look.edge}`} aria-hidden="true" /> : null}
          {badge ? (
            <span className={`mb-5 inline-flex h-12 w-12 shrink-0 items-center justify-center self-start rounded-[var(--fit-radius-sm)] ${look.tile} ${look.mark}`} aria-hidden="true">
              <Icon {...icon} size="24" />
            </span>
          ) : null}
          {label ? <Text as="p" text={label} className="fit-label mb-3" /> : null}
          {heading ? (
            <div className="flex items-start gap-3">
              {icon && !badge ? (
                <span className={`mt-1 shrink-0 ${look.mark}`} aria-hidden="true">
                  <Icon {...icon} size="26" />
                </span>
              ) : null}
              <H2 text={heading} className="fit-headline !text-[calc(clamp(1.6rem,3vw,2rem)*var(--type-headings,1))]" />
            </div>
          ) : null}
          {subtitle ? <Text as="p" text={subtitle} className="fit-title mt-3 !text-[color:var(--link)]" /> : null}
          {paragraphs.length ? (
            <div className="mt-4 space-y-3">
              {paragraphs.map((text, i) => <P key={i} text={text} className="fit-copy" />)}
            </div>
          ) : null}
          {entries.length && list === 'boxes' ? <Boxes entries={entries} columns={columns} /> : null}
          {entries.length && list === 'tags' ? <Tags entries={entries} /> : null}
          {entries.length && list !== 'boxes' && list !== 'tags' ? <Checklist look="panel" entries={entries} tickClassName={look.mark} className="mt-6" /> : null}
          <Links links={links} buttons={buttons} />
        </div>
      </div>
    </div>
  )
}
