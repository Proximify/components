import { Icon, Link, SocialIcon, Span, getSocialPlatform, stripTags } from '@uniweb/kit'
import Action from './Action.jsx'
import Address from './Address.jsx'
import Glyph from './Glyph.jsx'
import { HoursWeek } from './Hours.jsx'
import Say from './Say.jsx'

// How to reach a place, as its author groups it — Address, Hours, Contact — each a heading with its
// lines and its links. A link shows what it opens: a phone, an email or a map gets its icon beside its
// words, a profile (Instagram, Facebook…) its platform's icon, and any other link reads as the next
// step. The week's hours are a group of their own. One copy for every section that says how to reach
// a business: its contact details, a request form's ways, the header and the footer's profiles.
//
// A group is `{ heading, icon, lines, links }`: the author's words (utils/content.js `groupsOf`), or a
// location's record's (`html: false`, components/records.js `locationDetails`), drawn as text.

/** What a link opens. An email is an email here, never a profile, though kit counts `mailto:` as one. */
export function linkKind(href = '') {
  const to = String(href).toLowerCase()
  if (to.startsWith('tel:')) return 'phone'
  if (to.startsWith('mailto:')) return 'mail'
  if (/(^|\.|\/)maps\.|\/maps(\/|\?|$)|openstreetmap\.|maps\.apple\.com/.test(to)) return 'pin'
  const platform = getSocialPlatform(to)
  return platform && platform !== 'email' ? 'profile' : 'link'
}

/** Whether a link is to a profile on a platform kit knows, shown as its icon. */
export const isProfile = (link) => Boolean(link && getSocialPlatform(link.href))

// A profile's round button, as each place sets it: ringed, as the details and the footer do; bare, as
// the header does among its tools; ringed with no colour on hover, beside a request form's reason.
const RING = 'inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-heading hover:border-[color:var(--link)] hover:text-link'
const PROFILE = {
  ringed: { list: 'flex flex-wrap items-center gap-2', link: RING, named: true },
  footer: { list: 'flex flex-wrap items-center gap-1', link: RING, named: true },
  header: { list: 'flex items-center gap-1', link: 'inline-flex h-11 w-11 items-center justify-center rounded-full text-heading hover:text-link', named: false },
  plain: { link: 'inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-heading hover:text-link' },
}

/** One profile as its platform's icon, named by its link's words for a screen reader. */
export function ProfileLink({ link, look = 'ringed' }) {
  return (
    <Link href={link.href} title={link.label} aria-label={link.label} className={(PROFILE[look] || PROFILE.ringed).link}>
      <SocialIcon url={link.href} className="h-5 w-5" />
    </Link>
  )
}

/** Profiles as their platforms' icons; the list named `label` for a screen reader where its look says so. */
export function Profiles({ links, label, look = 'ringed', className = '' }) {
  const style = PROFILE[look] || PROFILE.ringed
  if (!links?.length) return null
  return (
    <ul className={`${style.list} ${className}`} aria-label={style.named ? label : undefined}>
      {links.map((link, i) => (
        <li key={`${link.href}-${i}`}>
          <ProfileLink link={link} look={look} />
        </li>
      ))}
    </ul>
  )
}

/** A section's own links, under its details: each the next step, and profiles as their icons. */
export function SectionLinks({ links, labels, className = '' }) {
  const all = links || []
  const profiles = all.filter((link) => linkKind(link.href) === 'profile')
  const others = all.filter((link) => linkKind(link.href) !== 'profile')
  if (!all.length) return null
  return (
    <div className={`flex flex-wrap items-center gap-x-7 gap-y-4 ${className}`}>
      {others.map((link, i) => <Action key={`${link.href}-${i}`} link={link} kind="go" />)}
      <Profiles links={profiles} label={labels.profiles} />
    </div>
  )
}

const GLYPH = { phone: 'phone', mail: 'mail', pin: 'pin' }

function Group({ group, labels }) {
  const html = group.html !== false
  const lines = (group.lines || []).filter((text) => (html ? stripTags(text) : String(text ?? '')).trim())
  const links = group.links || []
  const ways = links.filter((link) => GLYPH[linkKind(link.href)])
  const steps = links.filter((link) => linkKind(link.href) === 'link')
  const profiles = links.filter((link) => linkKind(link.href) === 'profile')
  return (
    <div className="min-w-0">
      {group.heading ? (
        <div className="mb-4 flex items-center gap-2.5 border-b border-border pb-3">
          {group.icon ? <Icon {...group.icon} size="18" className="shrink-0 text-link" /> : null}
          <Say as="h3" text={group.heading} html={html} className="fit-label" />
        </div>
      ) : null}
      {lines.length ? (
        <div className="space-y-1">
          {lines.map((text, i) => <Say key={i} as="p" text={text} html={html} className="fit-copy" />)}
        </div>
      ) : null}
      {ways.length ? (
        <ul className={lines.length ? 'mt-3' : ''}>
          {ways.map((link, i) => (
            <li key={`${link.href}-${i}`}>
              <Link href={link.href} className="group inline-flex min-h-11 max-w-full items-center gap-3 text-[1.0625rem] text-heading hover:text-link">
                <Glyph name={GLYPH[linkKind(link.href)]} size={18} className="shrink-0 text-link" />
                {/* An address has no space to break at: an email's breaks after its @, and any that is still
                    too long anywhere, rather than widen a phone's page. */}
                <span className="min-w-0 underline-offset-4 [overflow-wrap:anywhere] group-hover:underline">
                  {linkKind(link.href) === 'mail' ? <Address text={link.label} /> : link.label}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
      {steps.length ? (
        <div className={`flex flex-col items-start gap-3 ${lines.length || ways.length ? 'mt-4' : ''}`}>
          {steps.map((link, i) => <Action key={`${link.href}-${i}`} link={link} kind="go" />)}
        </div>
      ) : null}
      <Profiles links={profiles} label={labels.profiles} className={lines.length || ways.length || steps.length ? 'mt-4' : ''} />
    </div>
  )
}

/**
 * The groups, then the week's hours as a group of their own, in a grid whose columns the section
 * sets (`className`); `weekClassName` lets the week take a wider cell. A location's `note` on its
 * hours, such as "By appointment", closes that group, or makes it alone.
 */
export function Groups({ groups, hours, note, labels, locale, className = '', weekClassName = '' }) {
  const all = groups || []
  if (!all.length && !hours && !note) return null
  return (
    <div className={`grid gap-x-10 gap-y-9 ${className}`}>
      {all.map((group, i) => <Group key={i} group={group} labels={labels} />)}
      {hours || note ? (
        <div className={`min-w-0 ${weekClassName}`}>
          <h3 className="fit-label mb-1 border-b border-border pb-3">{labels.hours}</h3>
          <HoursWeek hours={hours} labels={labels} locale={locale} />
          {note ? <p className="fit-small mt-3">{note}</p> : null}
        </div>
      ) : null}
    </div>
  )
}

/**
 * The ways to reach a business as a short list with a form's reason: a label over each, its links
 * large, its lines under them. They hold without the form, so where the site takes no submissions
 * they stand on their own.
 */
export function Ways({ groups, className = '' }) {
  return (
    <dl className={`grid gap-6 sm:grid-cols-2 ${className}`}>
      {groups.map((group, i) => (
        <div key={i}>
          {group.heading ? (
            <dt>
              <Span text={group.heading} className="fit-label" />
            </dt>
          ) : null}
          <dd className="mt-2 space-y-1">
            {(group.links || []).map((link, j) => (
              <Link key={j} href={link.href} className="block text-lg font-bold text-heading [overflow-wrap:anywhere] hover:text-link">
                {link.label}
              </Link>
            ))}
            {(group.lines || []).map((line, j) => (
              <Say key={j} as="p" text={line} className="fit-small" />
            ))}
          </dd>
        </div>
      ))}
    </dl>
  )
}
