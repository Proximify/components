import { useEffect, useRef, useState } from 'react'
import { Link, Overlay, Text, useAppearance, useSearch } from '@uniweb/kit'
import Action from '../../components/Action.jsx'
import { Profiles } from '../../components/ContactGroups.jsx'
import Glyph from '../../components/Glyph.jsx'
import { fill } from '../../utils/words.js'
import { Img } from '../../components/Versions.jsx'

// The parts every arrangement of the bar is made of: plain React, given its entries, links and words
// by the Header's front desk. `fits` names the width from which the menu holds on one line (the
// front desk's `useRoom`); below it, and at every width for `none`, the menu is the phone's menu.

export const AT = {
  lg: { block: 'lg:block', flex: 'lg:flex', grid: 'lg:grid', hidden: 'lg:hidden', center: 'lg:justify-self-center', ml0: 'lg:ml-0' },
  xl: { block: 'xl:block', flex: 'xl:flex', grid: 'xl:grid', hidden: 'xl:hidden', center: 'xl:justify-self-center', ml0: 'xl:ml-0' },
  wide: { block: 'min-[1400px]:block', flex: 'min-[1400px]:flex', grid: 'min-[1400px]:grid', hidden: 'min-[1400px]:hidden', center: 'min-[1400px]:justify-self-center', ml0: 'min-[1400px]:ml-0' },
  '2xl': { block: '2xl:block', flex: '2xl:flex', grid: '2xl:grid', hidden: '2xl:hidden', center: '2xl:justify-self-center', ml0: '2xl:ml-0' },
  none: { block: '', flex: '', grid: '', hidden: '', center: '', ml0: '' },
}

/** The bar's box: solid, or see-through over the page's opening, in the opening's theme (`theme`). */
export function Frame({ ref, over, theme, children }) {
  const overContext = over && theme ? `context-${theme}` : ''
  return <div ref={ref} className={`transition-colors duration-200 ${over ? `bg-transparent ${overContext}` : 'bg-section shadow-[0_1px_0_var(--border)]'}`}>{children}</div>
}

const trim = (route) => String(route || '').replace(/^\/+|\/+$/g, '')

function isOn(item, route) {
  if (item.route == null && !item.href) return (item.children || []).some((child) => isOn(child, route))
  const own = trim(item.route ?? item.href)
  if (!own) return route === ''
  return route === own || route.startsWith(`${own}/`)
}

// The menu an entry opens. Where its entries carry a line about where they lead (a yaml:nav entry's
// `text`), each name is drawn bold with its line under it, as plain text, in a menu wide enough for
// a line to read in one or two.
function Dropdown({ entries }) {
  const described = entries.some((entry) => entry.description)
  return (
    <div className={`invisible absolute left-0 top-full z-50 ${described ? 'w-80' : 'min-w-60'} pt-2 opacity-0 transition-opacity group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100`}>
      <ul className="fit-panel p-2 shadow-xl">
        {entries.map((entry, j) => (
          <li key={`${entry.href}-${j}`}>
            <Link href={entry.href} className="block rounded-[var(--fit-radius-sm)] px-3 py-2.5 text-[0.98rem] text-heading hover:bg-muted hover:text-link">
              {described ? (
                <>
                  <span className="block font-semibold">{entry.label}</span>
                  {entry.description ? <span className="fit-small mt-0.5 block !text-[0.875rem] !leading-snug">{entry.description}</span> : null}
                </>
              ) : (
                entry.label
              )}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** The menu on a wide screen: `items` as links, an entry with entries under it opening a menu of them. */
export function DesktopMenu({ items, route, label, className = '' }) {
  return (
    <nav aria-label={label} className={className}>
      <ul className="flex items-center gap-1">
        {items.map((item, i) => (
          <li key={`${item.href}-${i}`} className="group relative">
            {(() => {
              // An entry with no address of its own opens the links under it; one with neither is words.
              const Trigger = item.href ? Link : item.children?.length ? 'button' : 'span'
              const props = item.href
                ? { href: item.href, 'aria-current': isOn(item, route) ? 'page' : undefined }
                : item.children?.length
                  ? { type: 'button', 'aria-haspopup': 'true' }
                  : {}
              return (
                <Trigger
                  {...props}
                  className={`inline-flex min-h-11 items-center gap-1 whitespace-nowrap rounded-[var(--fit-radius-sm)] px-3 fit-control [--fit-size:1.05rem] transition-colors hover:text-link ${isOn(item, route) ? 'text-link' : 'text-heading'}`}
                >
                  {item.label}
                  {item.children?.length ? <Glyph name="chevron" size={16} className="opacity-70" /> : null}
                </Trigger>
              )
            })()}
            {item.children?.length ? <Dropdown entries={item.children} /> : null}
          </li>
        ))}
      </ul>
    </nav>
  )
}

/**
 * The name and the logo, leading home: `name` and `line` (a line under it) are the parser's words,
 * `logo` a picture. With no name, the link is named for a screen reader by `homeLabel`.
 */
export function Brand({ name, line, logo, homeLabel, center = false }) {
  const wordmark = name ? <Text as="span" text={name} className="font-display text-[1.25rem] [font-weight:var(--fit-brand-weight,var(--fit-heading-weight,700))] leading-none tracking-[calc(0.04em*var(--fit-heading-tracking,0))] text-heading [text-transform:var(--fit-heading-case)] min-[400px]:text-[1.45rem] sm:whitespace-nowrap" /> : null
  return (
    // On the narrowest phones a long business name takes two lines and a smaller size,
    // so the menu button stays on the screen; from a small tablet up it keeps one line.
    <Link href="/" className={`inline-flex min-h-11 min-w-0 items-center gap-3 sm:shrink-0 ${center ? 'justify-center' : ''}`} aria-label={name ? undefined : homeLabel}>
      {logo ? <Img image={logo} alt="" className="h-9 w-auto shrink-0" /> : null}
      {line ? (
        <span className={`flex min-w-0 flex-col gap-1.5 ${center ? 'items-center text-center' : ''}`}>
          {wordmark}
          {/* A pause between the two where the link is read out: "Le Verdelet, Bar bistro". */}
          <span className="fit-sr">, </span>
          <Text as="span" text={line} className="fit-label !text-[0.68rem] !leading-tight !text-[color:var(--subtle)] sm:whitespace-nowrap" />
        </span>
      ) : (
        wordmark
      )}
    </Link>
  )
}

// The links after the button: any link that is not a profile, shown as its words. In the bar each keeps
// to one line, a phone number above all; the button's words may take two.
function TextLinks({ links, className = '' }) {
  if (!links.length) return null
  return (
    <ul className={`flex items-center gap-x-4 gap-y-1 ${className}`}>
      {links.map((link, i) => (
        <li key={`${link.href}-${i}`}>
          <Link href={link.href} className="inline-flex min-h-11 items-center text-[0.95rem] font-semibold text-heading underline-offset-4 hover:text-link hover:underline">{link.label}</Link>
        </li>
      ))}
    </ul>
  )
}

// The site's languages in the bar (utils/locales.js): a button with the globe and the name of the
// language being read, which opens a menu of every language by its own name, the one being read
// marked. It is a `<details>`, so it opens before the page's script has run, and the keyboard and a
// screen reader meet it as a button that says whether it is open; Escape or a click elsewhere closes it.
function Languages({ locales, label }) {
  const box = useRef(null)
  const [open, setOpen] = useState(false)
  // Opened before the page's script ran: the toggle came before React was there to hear it.
  useEffect(() => {
    if (box.current?.open) setOpen(true)
  }, [])
  useEffect(() => {
    if (!open) return undefined
    const close = (event) => {
      const details = box.current
      if (!details) return
      if (event.type === 'keydown') {
        if (event.key !== 'Escape') return
        details.open = false
        details.querySelector('summary')?.focus()
      } else if (!details.contains(event.target)) {
        details.open = false
      }
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', close)
    }
  }, [open])
  if (locales.length < 2) return null
  const reading = locales.find((locale) => locale.active) || locales[0]
  return (
    <details ref={box} className="group relative" onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 whitespace-nowrap rounded-[var(--fit-radius-sm)] px-2 fit-control [--fit-size:1rem] text-heading hover:text-link [&::-webkit-details-marker]:hidden">
        <Glyph name="globe" size={18} className="text-subtle" />
        <span className="fit-sr">{label}: </span>
        {reading.name}
        <Glyph name="chevron" size={16} className="opacity-70 transition-transform group-open:rotate-180" />
      </summary>
      <ul className="fit-panel absolute right-0 top-full z-50 mt-2 min-w-44 p-2 shadow-xl">
        {locales.map((locale) => (
          <li key={locale.code}>
            {locale.active ? (
              <span aria-current="true" className="block rounded-[var(--fit-radius-sm)] px-3 py-2.5 text-[0.98rem] font-semibold text-heading">
                {locale.name}
              </span>
            ) : (
              <Link
                reload
                href={locale.href}
                hrefLang={locale.code}
                lang={locale.code}
                className="block rounded-[var(--fit-radius-sm)] px-3 py-2.5 text-[0.98rem] text-heading hover:bg-muted hover:text-link"
              >
                {locale.name}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </details>
  )
}

// The site's languages in the phone's menu: every one by its own name, the one being read marked.
function LanguageList({ locales, label }) {
  if (locales.length < 2) return null
  return (
    <div className="flex flex-wrap items-center gap-x-3" role="group" aria-label={label}>
      <Glyph name="globe" size={18} className="text-subtle" />
      {locales.map((locale) =>
        locale.active ? (
          <span key={locale.code} aria-current="true" className="inline-flex min-h-11 items-center fit-control [--fit-size:1rem] text-heading">
            {locale.name}
          </span>
        ) : (
          <Link
            key={locale.code}
            reload
            href={locale.href}
            hrefLang={locale.code}
            lang={locale.code}
            className="inline-flex min-h-11 items-center fit-control [--fit-size:1rem] [font-weight:400] text-body underline-offset-4 hover:text-link hover:underline"
          >
            {locale.name}
          </Link>
        ),
      )}
    </div>
  )
}

function Scheme({ labels }) {
  const { scheme, toggle, canToggle } = useAppearance()
  if (!canToggle) return null
  const dark = scheme === 'dark'
  return (
    <button type="button" onClick={toggle} aria-label={dark ? labels.light : labels.dark} className="inline-flex h-11 w-11 items-center justify-center rounded-full text-heading hover:text-link">
      <Glyph name={dark ? 'sun' : 'moon'} size={20} />
    </button>
  )
}

// More than the panel shows at once, so the ones after them are asked for only by someone who goes down to them.
const PART = { limit: 20 }

// Search over the site's index, in a panel across the top, to the last result. With no search on the
// site, or a host that declines it, nothing.
function Search({ website, labels }) {
  const [open, setOpen] = useState(false)
  const [text, setText] = useState('')
  const { query, results, isLoading, error, next, more, isEnabled } = useSearch(website)
  const input = useRef(null)
  const panel = useRef(null)
  const end = useRef(null)
  useEffect(() => {
    if (open) input.current?.focus()
  }, [open])
  // The end of the list, as it comes near, asks for the results after it. Where they couldn't be had, it
  // asks again when it comes near again.
  useEffect(() => {
    if (!end.current) return
    const watch = new IntersectionObserver(([entry]) => entry.isIntersecting && more(), { root: panel.current, rootMargin: '200px' })
    watch.observe(end.current)
    return () => watch.disconnect()
  }, [open, next, results.length, more])
  if (!isEnabled) return null
  const close = () => {
    setOpen(false)
    setText('')
    query('')
  }
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-label={labels.search} className="inline-flex h-11 w-11 items-center justify-center rounded-full text-heading hover:text-link">
        <Glyph name="search" size={20} />
      </button>
      {open ? (
        <Overlay onClose={close}>
          <div ref={panel} role="dialog" aria-modal="true" aria-label={labels.search} className="context-dark fixed inset-x-0 top-0 z-50 max-h-[85vh] overflow-y-auto border-b border-border bg-section">
            <div className="fit-wrap py-6">
              <div className="flex items-center gap-3">
                <Glyph name="search" size={22} className="text-subtle" />
                <input
                  ref={input}
                  type="search"
                  value={text}
                  onChange={(event) => {
                    setText(event.target.value)
                    query(event.target.value, PART)
                    // What these words find is read from its top, wherever the list was.
                    panel.current?.scrollTo(0, 0)
                  }}
                  placeholder={labels.searchPlaceholder}
                  aria-label={labels.searchPlaceholder}
                  className="fit-field !min-h-14 flex-1 !text-lg"
                />
                <button type="button" onClick={close} aria-label={labels.searchClose} className="inline-flex h-12 w-12 items-center justify-center text-heading hover:text-link">
                  <Glyph name="close" size={24} />
                </button>
              </div>
              {text.trim() ? (
                <ul className="mt-4 divide-y divide-[color:var(--border)]" aria-live="polite">
                  {results.map((result) => (
                    <li key={result.id || result.href}>
                      <Link href={result.href} onClick={close} className="block py-4 hover:text-link">
                        <span className="fit-title block">{result.title || result.pageTitle}</span>
                        {result.pageTitle && result.title && result.pageTitle !== result.title ? <span className="fit-small block">{result.pageTitle}</span> : null}
                        {result.excerpt ? <span className="fit-small mt-1 block">{result.excerpt}</span> : null}
                      </Link>
                    </li>
                  ))}
                  {next ? <li ref={end} role="presentation" className="h-10" /> : null}
                  {!isLoading && results.length === 0 ? (
                    <li className="fit-copy py-6">{error ? labels.searchFailed : fill(labels.noResults, { query: text.trim() })}</li>
                  ) : null}
                </ul>
              ) : null}
            </div>
          </div>
        </Overlay>
      ) : null}
    </>
  )
}

/**
 * What sits at the bar's end: the other links, the profiles and the languages (on a wide screen),
 * search (when `search`, over `website`'s index), the light and dark switch, the main action, and
 * the button that opens the phone's menu (`menuOpen`, `onMenu`).
 */
export function Tools({ fits, action, links, profiles, locales, labels, search, website, menuOpen, onMenu }) {
  const at = AT[fits] || AT.lg
  return (
    <div className="flex items-center gap-1">
      <div className={`hidden items-center gap-1 ${at.flex}`}>
        <TextLinks links={links} className="mr-2 whitespace-nowrap" />
        <Profiles links={profiles} look="header" />
        <Languages locales={locales} label={labels.languages} />
      </div>
      {search ? <Search website={website} labels={labels} /> : null}
      <Scheme labels={labels} />
      {action ? <Action link={action} small className="ml-2 hidden sm:inline-flex" /> : null}
      <button
        type="button"
        className={`inline-flex h-11 w-11 items-center justify-center text-heading ${at.hidden}`}
        aria-expanded={menuOpen}
        aria-controls="fit-phone-menu"
        aria-label={menuOpen ? labels.close : labels.menu}
        onClick={onMenu}
      >
        <Glyph name={menuOpen ? 'close' : 'menu'} size={26} />
      </button>
    </div>
  )
}

/** The menu that opens under the bar, below the width the menu fits in: its entries, then the rest. */
export function PhoneMenu({ fits, items, action, links, profiles, locales, labels, open, onClose }) {
  const at = AT[fits] || AT.lg
  return (
    <div id="fit-phone-menu" hidden={!open} className={`border-t border-border bg-section ${at.hidden}`}>
      <nav aria-label={labels.nav} className="fit-wrap flex flex-col py-3">
        {items.map((item, i) => (
          <div key={`${item.href}-${i}`} className="border-b border-border last:border-0">
            {item.href ? (
              <Link href={item.href} onClick={onClose} className="flex min-h-12 items-center fit-control [--fit-size:1.25rem] [--fit-track:0.04em] leading-[calc(1.75/1.25)] text-heading">
                {item.label}
              </Link>
            ) : (
              <p className="flex min-h-12 items-center fit-control [--fit-size:1.25rem] [--fit-track:0.04em] leading-[calc(1.75/1.25)] text-heading">{item.label}</p>
            )}
            {item.children?.length ? (
              <ul className="pb-3 pl-4">
                {item.children.map((child, j) => (
                  <li key={`${child.href}-${j}`}>
                    <Link href={child.href} onClick={onClose} className="flex min-h-10 items-center text-base text-body hover:text-link">{child.label}</Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ))}
        <div className="flex flex-wrap items-center gap-4 pt-4">
          {action ? <Action link={action} small /> : null}
          <LanguageList locales={locales} label={labels.languages} />
          <TextLinks links={links} className="flex-wrap" />
          <Profiles links={profiles} look="header" />
        </div>
      </nav>
    </div>
  )
}
