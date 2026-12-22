import { useEffect, useRef } from 'react'
import { motion, panelId, tabId } from './scroll.js'

// The row of tabs, one for each part: links to the parts, in the page's navigation (`nav`), or,
// where one part shows at a time and scripts run (`tabs`), the tabs of a tab list, chosen with a
// click or the arrow keys. On a phone the row runs to the screen's edges and scrolls sideways,
// keeping the current tab in view.

const TAB = 'flex min-h-11 items-center whitespace-nowrap fit-control [--fit-size:1rem] transition-colors'
const LOOK = {
  tabs: { on: 'rounded-[var(--fit-radius-button)] bg-primary px-4 text-primary-foreground', off: 'rounded-[var(--fit-radius-button)] px-4 text-subtle hover:bg-muted hover:text-heading' },
  // The part in view underlined by the house's light bar, the theme's two lights side by side.
  underline: {
    on: 'min-h-14 bg-[linear-gradient(90deg,var(--fit-light-a),var(--fit-light-b))] bg-[length:100%_3px] bg-bottom bg-no-repeat text-heading',
    off: 'min-h-14 text-subtle hover:text-heading',
  },
}

/**
 * @param {Array<{ id: string, label: string }>} parts - each part's anchor and the words of its tab
 * @param {string} current - the id of the part in view, or shown
 * @param {string} label - the row's name, the section's word
 * @param {(event: Event, id: string) => void} onChoose - a tab chosen
 * @param {boolean} [nav] - a landmark of the page's navigation, named `label`
 * @param {boolean} [tabs] - the tabs of a tab list, each showing its own panel (`panelId`)
 */
export default function TabRow({ parts, current, label, look, left = false, onChoose, nav = false, tabs = false }) {
  const row = useRef(null)
  // The current tab in view, in a row wider than the screen.
  useEffect(() => {
    const list = row.current
    const tab = list?.querySelector(`[data-part="${CSS.escape(current)}"]`)
    if (!list || !tab || list.scrollWidth <= list.clientWidth) return
    list.scrollTo({ left: Math.max(0, tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2), behavior: motion() })
  }, [current])

  // In a tab list, the arrow keys move to the tab before or after, Home and End to the first and last.
  const onKeyDown = (event) => {
    const at = parts.findIndex((part) => part.id === current)
    const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: parts.length - 1 }[event.key]
    if (to == null || at < 0) return
    const next = parts[(to + parts.length) % parts.length]
    onChoose(event, next.id)
    row.current?.querySelector(`[data-part="${CSS.escape(next.id)}"]`)?.focus()
  }

  const style = LOOK[look] || LOOK.tabs
  const Box = nav ? 'nav' : 'div'
  return (
    <Box aria-label={nav ? label : undefined} className="fit-wrap">
      <div ref={row} className="relative -mx-[var(--page-gutter)] overflow-x-auto px-[var(--page-gutter)] [scrollbar-width:none] md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden">
        <ul
          role={tabs ? 'tablist' : undefined}
          aria-label={nav ? undefined : label}
          onKeyDown={tabs ? onKeyDown : undefined}
          className={`flex w-max ${look === 'underline' ? 'gap-7' : 'gap-1 py-2'} ${left ? '' : 'mx-auto'}`}
        >
          {parts.map((part) => {
            const on = part.id === current
            return (
              <li key={part.id} role={tabs ? 'presentation' : undefined}>
                <a
                  href={`#${part.id}`}
                  data-part={part.id}
                  {...(tabs
                    ? { id: tabId(part.id), role: 'tab', 'aria-selected': on, 'aria-controls': panelId(part.id), tabIndex: on ? 0 : -1 }
                    : { 'aria-current': on ? 'true' : undefined })}
                  onClick={(event) => onChoose(event, part.id)}
                  className={`${TAB} ${on ? style.on : style.off}`}
                >
                  {part.label}
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </Box>
  )
}
