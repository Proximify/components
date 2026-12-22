import { Icon, Link } from '@uniweb/kit'
import Glyph from './Glyph.jsx'
import Say from './Say.jsx'

// The points that go with a line — open to everyone, two minutes, nothing to sign, what a plan
// includes — each ticked: one copy for every section that draws a checklist. An entry is its words
// (`text`, the author's or plainly marked), or a link alone (`link`, drawn as that link), and may
// carry a second, smaller line (`second`) and the icon its author wrote on its line (`icon`), drawn
// in place of the tick: `- ![](lu-map-pin) Brooklyn` is a line marked with its pin.
//
// `look` names how the list is set, each as a section has set its own until now: the words of an
// opening or a closing (`opening`, down the column, or in a row that wraps where the words are
// centred), a card's points (`card`; `plan` and `saving` the same with their words inline), a ruled
// list (`ruled`, `panel` with a second line), the two sides of a comparison (`compare`, the tick
// given), an answer's points (`answer`) and the reasons beside a form (`reason`).

const LOOKS = {
  opening: {
    list: (center) => (center ? 'flex flex-wrap justify-center gap-x-8 gap-y-3' : 'space-y-3'),
    item: 'fit-copy flex gap-3 text-left !text-base',
    tick: 'mt-1 shrink-0',
    as: 'span',
    link: 'underline underline-offset-4 hover:text-link',
    filter: true,
  },
  card: { list: () => 'space-y-2.5', item: 'fit-copy flex gap-3 !text-base', tick: 'mt-1 shrink-0', as: 'p' },
  plan: { list: () => 'space-y-2.5', item: 'fit-copy flex gap-3 !text-base', tick: 'mt-1 shrink-0', as: 'span' },
  saving: { list: () => 'space-y-2', item: 'fit-copy flex gap-3 !text-base', tick: 'mt-1 shrink-0', as: 'span' },
  ruled: {
    list: (center) => `border-t border-border text-left ${center ? 'mx-auto max-w-lg' : ''}`,
    item: 'fit-copy flex gap-3 border-b border-border py-2.5 !text-base',
    tick: 'mt-1 shrink-0',
    as: 'p',
  },
  panel: {
    list: () => 'border-t border-border',
    item: 'flex gap-3 border-b border-border py-3',
    tick: 'mt-1 shrink-0',
    as: 'p',
    text: 'fit-copy !text-base',
    second: 'fit-small mt-0.5',
  },
  compare: { list: () => 'space-y-3', item: 'fit-copy flex gap-3 border-t border-border pt-3', tick: 'mt-1 shrink-0', as: 'p', keepEmpty: true },
  answer: { list: () => 'space-y-2 !list-none !pl-0', item: 'fit-copy flex gap-3', tick: 'mt-1.5 shrink-0', as: 'p', keepEmpty: true },
  reason: { list: () => 'space-y-3', item: 'fit-copy flex gap-3', tick: 'mt-1 shrink-0', size: 20, as: 'p', link: 'underline-offset-4 hover:text-link hover:underline' },
}

/**
 * @param {Array<{ text?: string|object, link?: { href: string, label: string }, second?: string|object }>} entries
 * @param {string} [look] - one of LOOKS
 * @param {boolean} [center] - the list as a row that wraps, or centred, where the look has one
 * @param {string} [tick] - the glyph each entry is marked with: `check`, or `close` for what is not
 * @param {string} [tickClassName] - the mark's colour, the link's by default
 * @param {boolean} [html] - whether the entries' words are the parser's (they are, unless marked plain)
 */
export default function Checklist({ entries, look = 'card', center = false, tick = 'check', tickClassName = 'text-link', html = true, className = '' }) {
  const style = LOOKS[look] || LOOKS.card
  const all = Array.isArray(entries) ? entries : []
  const shown = style.filter ? all.filter((entry) => entry?.text || entry?.link) : all
  if (!shown.length && !style.keepEmpty) return null
  return (
    <ul className={`${style.list(center)} ${className}`}>
      {shown.map((entry, i) => {
        const link = !entry.text && style.link ? entry.link : null
        return (
          <li key={i} className={style.item}>
            {entry.icon ? (
              <Icon {...entry.icon} size={String(style.size || 18)} className={`${style.tick} ${tickClassName}`} />
            ) : (
              <Glyph name={tick} size={style.size || 18} className={`${style.tick} ${tickClassName}`} />
            )}
            {style.second ? (
              <div className="min-w-0">
                <Say as="p" text={entry.text} html={html} className={style.text} />
                {entry.second ? <Say as="p" text={entry.second} html={html} className={style.second} /> : null}
              </div>
            ) : link ? (
              <Link href={link.href} className={style.link}>{link.label}</Link>
            ) : (
              <Say as={style.as} text={entry.text} html={html} />
            )}
          </li>
        )
      })}
    </ul>
  )
}
