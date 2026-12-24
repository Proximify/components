import { Fragment } from 'react'
import { Icon, P } from '@uniweb/kit'
import BackLink from './BackLink.jsx'
import Glyph from './Glyph.jsx'
import Say, { wordsOf } from './Say.jsx'

// The words of a section's opening or closing, in the order a reader meets them: the way back, an
// icon, a small label, the heading, a line of words under it, a short rule where the foundation draws
// one (`--fit-bar`), a quote, the lede and a line after it, then whatever the section adds (`children`:
// a checklist, its actions, figures, a form), and a note at the end. Every part is optional and draws
// nothing when empty. Words are the author's — the parser's markup, drawn through kit — or a record's,
// marked with `plain()` (Say.jsx).
//
// `look` names how they are set, each as a section has set its own until now:
//   section    the heading of most sections (Head.jsx)
//   opening    the opening of a page (Hero): `display` sets the line as large as the site's opening
//   closing    a closing line and its action (CallToAction); `split`, its words beside the button
//   spotlight  one thing with its picture (Spotlight), a quote set large
//   person, service, project, article, location   the opening of one record's own page
// `center` centres them where the look has a centred form.

const SUBTITLE = '!text-[color:var(--link)]'
const RECORD_TITLE = 'fit-display-page !text-[calc(var(--fit-record-title-size,clamp(2.1rem,5.5vw,3.5rem))*var(--type-headings,1))]'

// Each look: the box (`box`, a tag and its classes, or none: the words go straight into the
// section's own markup), and each part's classes; a part a look leaves out is not drawn.
const LOOKS = {
  section: {
    box: 'header',
    boxClass: ({ center, className }) => `${center ? 'mx-auto text-center' : ''} max-w-3xl ${className}`,
    label: 'fit-label fit-eyebrow mb-4',
    heading: () => 'fit-headline',
    subtitle: `fit-title mt-3 ${SUBTITLE}`,
    bar: 'heading',
    lede: 'fit-lede mt-6',
  },
  opening: {
    box: 'div',
    boxClass: ({ center }) => (center ? 'mx-auto text-center' : ''),
    icon: ({ center }) => `mb-6 text-link ${center ? 'mx-auto' : ''}`,
    label: 'fit-label fit-eyebrow mb-5',
    headingAs: 'h1',
    heading: ({ display }) => (display ? 'fit-display' : 'fit-display-page'),
    subtitle: `fit-title mt-5 ${SUBTITLE}`,
    ledeGroup: ({ center }) => `mt-6 max-w-2xl space-y-3 ${center ? 'mx-auto' : ''}`,
    // Centred, each paragraph too, once a foundation's measure makes it narrower than the group.
    lede: ({ center }) => `fit-lede ${center ? 'mx-auto' : ''}`,
  },
  closing: {
    box: 'div',
    boxClass: ({ center }) => (center ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'),
    label: 'fit-label fit-eyebrow mb-4',
    heading: () => 'fit-headline',
    bar: 'always',
    lede: 'fit-lede mt-6',
    note: 'fit-small mt-6',
  },
  split: {
    box: 'div',
    boxClass: () => undefined,
    label: 'fit-label fit-eyebrow mb-4',
    heading: () => 'fit-headline',
    lede: 'fit-lede mt-4',
    note: 'fit-small mt-5',
  },
  spotlight: {
    box: 'div',
    boxClass: ({ center }) => `max-w-2xl ${center ? 'mx-auto text-center' : ''}`,
    label: 'fit-label fit-eyebrow mb-4',
    heading: () => 'fit-headline',
    subtitle: `fit-title mt-3 ${SUBTITLE}`,
    bar: 'always',
    quote: true,
    ledeGroup: () => 'mt-5 space-y-4',
    lede: ({ center }) => `fit-copy ${center ? 'mx-auto' : ''}`,
  },
  person: {
    label: 'fit-label !text-[color:var(--subtle)]',
    headingAs: 'h1',
    heading: ({ label }) => `${RECORD_TITLE} ${label ? 'mt-3' : ''}`,
    subtitle: `fit-title mt-4 ${SUBTITLE}`,
    bar: 'record',
    lede: ({ center }) => `fit-lede mt-6 max-w-2xl ${center ? 'mx-auto' : ''}`,
  },
  service: {
    box: 'div',
    boxClass: () => undefined,
    mark: true,
    headingAs: 'h1',
    heading: () => RECORD_TITLE,
    bar: 'record',
    lede: 'fit-lede mt-6 max-w-3xl',
  },
  project: {
    box: 'div',
    boxClass: () => undefined,
    label: 'fit-label fit-eyebrow mb-3',
    headingAs: 'h1',
    heading: () => RECORD_TITLE,
    subtitle: `fit-title mt-5 ${SUBTITLE}`,
    bar: 'record',
    lede: 'fit-lede mt-6 max-w-3xl',
  },
  article: {
    box: 'div',
    boxClass: () => 'mx-auto max-w-[44rem]',
    back: '',
    label: ({ back }) => `fit-label ${back ? 'mt-6' : ''}`,
    headingAs: 'h1',
    heading: ({ back, label }) => `${RECORD_TITLE} ${back || label ? 'mt-3' : ''}`,
    bar: 'record',
    note: 'fit-small mt-5',
    keepNote: true,
  },
  location: {
    back: 'mb-5',
    label: 'fit-label fit-eyebrow mb-4',
    headingAs: 'h1',
    heading: () => 'fit-display-page',
    subtitle: `fit-title mt-5 ${SUBTITLE}`,
    lede: 'fit-lede mt-5 max-w-2xl',
    more: 'fit-small mt-4 max-w-2xl',
  },
}

const classOf = (value, flags) => (typeof value === 'function' ? value(flags) : value)
const filled = (value) => (Array.isArray(value) ? value.some((line) => String(line ?? '').trim()) : Boolean(value))

/**
 * @param {string} look - one of LOOKS
 * @param {object} [back] - the way back, `{ href, label }` (utils/anchors.js `wayBack`)
 * @param {object|string} [icon] - an icon over the words: an author's (`{ ... }`, kit's) or a record's name
 * @param {string|string[]|object} [label] - the small label above the heading
 * @param {string|string[]|object} [heading]
 * @param {string|string[]|object} [subtitle] - the line under the heading
 * @param {string|object} [quote] - a line in someone's own words, set large
 * @param {string|string[]|object} [lede] - one paragraph, or several where the look sets several
 * @param {string|object} [more] - a smaller line after the lede
 * @param {string|object} [note] - a small line at the end, after what the section adds
 * @param {boolean} [bar] - whether the foundation's rule may show under a section's heading (the other looks set their own)
 * @param {string} [className] - classes on the section heading's box
 */
export default function Words({ look = 'section', back, icon, label, heading, subtitle, quote, lede, more, note, center = false, display = false, bar = true, className = '', children }) {
  const style = LOOKS[look] || LOOKS.section
  const flags = { center, display, back: Boolean(back), label: filled(label), className }
  const Box = style.box || Fragment
  const boxProps = style.box ? { className: classOf(style.boxClass, flags) } : {}
  const showBar = style.bar === 'always' || style.bar === 'record' || (style.bar === 'heading' && bar && filled(heading))
  const ledes = (Array.isArray(lede) ? lede : [lede]).filter(filled)

  return (
    <Box {...boxProps}>
      {style.back != null && back ? <BackLink to={back} className={style.back} /> : null}
      {style.icon && icon ? <Icon {...icon} size="40" className={classOf(style.icon, flags)} /> : null}
      {style.mark && icon ? (
        <span className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-full border border-border text-link">
          <Icon icon={icon} size="26" />
        </span>
      ) : null}
      {style.label && filled(label) ? <Say as="p" text={label} className={classOf(style.label, flags)} /> : null}
      <Say as={style.headingAs || 'h2'} text={heading} className={classOf(style.heading, flags)} />
      {style.subtitle && filled(subtitle) ? <Say as="p" text={subtitle} className={style.subtitle} /> : null}
      {showBar ? <span className={style.bar === 'record' ? 'fit-bar mt-6' : `fit-bar mt-6 ${center ? 'mx-auto' : ''}`} aria-hidden="true" /> : null}
      {style.quote && filled(quote) ? (
        <blockquote className={`mt-7 flex gap-3 font-display text-[1.6rem] [font-weight:var(--fit-quote-weight,500)] leading-snug text-heading ${center ? 'justify-center' : ''}`}>
          <Glyph name="quote" size={26} className="mt-1 shrink-0 text-link" />
          <Say as="p" text={quote} />
        </blockquote>
      ) : null}
      {style.ledeGroup ? (
        ledes.length ? (
          <div className={classOf(style.ledeGroup, flags)}>
            {ledes.map((text, i) => <Say key={i} as="p" text={text} className={classOf(style.lede, flags)} />)}
          </div>
        ) : null
      ) : style.lede && ledes.length ? (
        ledes.length > 1 ? <P text={ledes} className={classOf(style.lede, flags)} /> : <Say as="p" text={ledes[0]} className={classOf(style.lede, flags)} />
      ) : null}
      {style.more && filled(more) ? <Say as="p" text={more} className={style.more} /> : null}
      {children}
      {style.keepNote ? <p className={style.note}>{wordsOf(note)}</p> : style.note && filled(note) ? <Say as="p" text={note} className={style.note} /> : null}
    </Box>
  )
}
