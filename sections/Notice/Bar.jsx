import { useEffect, useMemo, useState } from 'react'
import { Icon, Link, Span, stripTags } from '@uniweb/kit'
import Glyph from '../../components/Glyph.jsx'
import { BAR_HEIGHT } from './height.js'

// The notice's bar: plain React, given its words and settings by the Notice front desk.
//
// It sits first in the header area, which the runtime keeps in view while the header sticks, so it
// draws no positioning of its own. It is drawn at the height its type declares (`height.js`), so the
// first paint under the header leaves room for it: on a phone the notice takes up to two lines and
// is itself the link to where the first button goes, and the buttons show from a tablet up. An icon
// may lead the notice there, and the links sit centred beside it or across on the right (`spread`).
//
// It ends by itself at `ends` (`until.js`): a page drawn before then shows it, in the prerender and
// in the browser alike, and a page drawn after shows nothing, while one left open loses it at that
// moment. A visitor can close it with the button at its end; the browser keeps that in its storage,
// under a name made from what the notice says, so it stays closed for them until its words change.

// Each colour and the text on it, from the theme of the section's context. A red band takes the
// section's own surface as its text: light on the light contexts' red, dark on the dark one's.
const TONES = {
  brand: 'bg-primary text-primary-foreground',
  important: 'border-b-2 border-warning bg-warning-subtle text-heading',
  urgent: 'bg-error text-section',
}

const BUTTON =
  'hidden shrink-0 items-center whitespace-nowrap rounded-[var(--fit-radius-button)] border border-current px-3 py-0.5 fit-control [--fit-size:0.8rem] [--fit-track:0.08em] leading-snug transition-opacity hover:opacity-80 focus-visible:outline-current md:inline-flex'
const CLOSE =
  'inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--fit-radius-sm)] opacity-80 transition-opacity hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-current'
const NOTICE = 'line-clamp-2 text-[0.84rem] font-bold leading-snug [&_a]:underline [&_a]:underline-offset-2'

// The longest a browser's timer waits, about 24 days: a notice that ends later is checked again
// when a page of the site is next opened.
const LONGEST_WAIT = 2 ** 31 - 1

// Where a visitor's closing is kept: an entry per notice, named after what it says, so a notice
// whose words change shows again.
const CLOSED = 'notice.closed.'

// A short name for what a notice says, its words and its links' words (FNV-1a, in base 36).
function fingerprint(message, links) {
  const said = [stripTags(String(message ?? '')), ...links.map((link) => link.label)].join('\n').replace(/\s+/g, ' ').trim()
  let hash = 0x811c9dc5
  for (let i = 0; i < said.length; i++) {
    hash ^= said.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193)
  }
  return (hash >>> 0).toString(36)
}

// Whether this visitor closed the notice. With no storage — on a server, in a private window, on a
// site whose storage is blocked — they didn't, and it shows.
function closedBefore(key) {
  try {
    return typeof window !== 'undefined' && window.localStorage.getItem(key) === '1'
  } catch {
    return false
  }
}

function rememberClosed(key) {
  try {
    window.localStorage.setItem(key, '1')
  } catch {
    /* not kept: it shows again the next time the site is opened */
  }
}

/**
 * @param {string|string[]} message - the notice, the parser's words
 * @param {Array<{ href: string, label: string }>} links - up to two, drawn as small buttons
 * @param {object} [icon] - an icon before the notice, from a tablet up
 * @param {'brand'|'important'|'urgent'} tone
 * @param {boolean} spread - the notice on the left and its links on the right, else both centred
 * @param {number|null} ends - the moment, in milliseconds, after which it no longer shows
 * @param {boolean} closable - a button at its end that closes it
 * @param {string} closeLabel - that button's name, the section's word
 */
export default function Bar({ message, links, icon, tone, spread, ends, closable, closeLabel }) {
  const key = CLOSED + fingerprint(message, links)
  const closedHere = useMemo(() => closable && closedBefore(key), [closable, key])
  const [shut, setShut] = useState(null)
  const [checks, check] = useState(0)

  // A notice that ends while its page is open goes at that moment.
  useEffect(() => {
    if (ends == null) return undefined
    const wait = ends - Date.now()
    if (wait <= 0 || wait > LONGEST_WAIT) return undefined
    const timer = window.setTimeout(() => check((n) => n + 1), wait + 50)
    return () => window.clearTimeout(timer)
  }, [ends, checks])

  if (!message && !links.length) return null
  if (ends != null && Date.now() >= ends) return null
  if (closable && (closedHere || shut === key)) return null

  const close = () => {
    rememberClosed(key)
    setShut(key)
  }
  // A notice holding a link of its own is not wrapped in another one.
  const leads = links[0] && !/<a[\s>]/i.test(String(message || ''))

  return (
    <div className={`flex items-center ${TONES[tone] || TONES.brand}`} style={{ height: BAR_HEIGHT }}>
      <div className="fit-wrap flex items-center gap-x-3">
        {/* The close button's width on the other side, so a centred notice stays in the middle. */}
        {closable && !spread ? <span className="hidden w-9 shrink-0 md:block" aria-hidden="true" /> : null}
        <div className={`flex min-w-0 flex-1 items-center gap-x-4 ${spread ? 'justify-center text-center md:justify-between md:text-left' : 'justify-center text-center'}`}>
          {icon ? (
            <span className="hidden shrink-0 md:inline-flex" aria-hidden="true">
              <Icon {...icon} size="18" />
            </span>
          ) : null}
          {message && leads ? (
            <Link href={links[0].href} className="min-w-0 focus-visible:outline-current md:hidden">
              <Span text={message} className={NOTICE} />
            </Link>
          ) : null}
          {message && !leads ? <Span text={message} className={`min-w-0 md:hidden ${NOTICE}`} /> : null}
          {message ? (
            <Span text={message} className={`hidden min-w-0 truncate text-[0.88rem] font-bold [&_a]:underline [&_a]:underline-offset-2 md:block ${spread ? 'md:mr-auto' : ''}`} />
          ) : null}
          {links.map((link, i) => (
            <Link key={`${link.href}-${i}`} href={link.href} className={BUTTON}>
              {link.label}
            </Link>
          ))}
        </div>
        {closable ? (
          <button type="button" onClick={close} aria-label={closeLabel} title={closeLabel} className={CLOSE}>
            <Glyph name="close" size={16} />
          </button>
        ) : null}
      </div>
    </div>
  )
}
