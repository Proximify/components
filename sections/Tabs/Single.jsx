import { useEffect, useState } from 'react'
import { useRouting } from '@uniweb/kit'
import TabRow from './TabRow.jsx'
import { fragmentId, panelId, tabId } from './scroll.js'

// One part at a time: the tabs above, and under them the part whose tab is chosen, the others
// hidden. A part an address names (`#section-…`) is the one shown, and choosing a tab writes it in
// the address, so it can be shared.
//
// The page as built shows the first part, as the browser's first render does. Without scripts the
// tabs stay links: a link to a part shows that part instead, by the address alone (`:target`,
// below). Once scripts run (`ready`), the tabs are a tab list and choose the part shown.

// The parts with no scripts: each but the first is hidden unless the address names it, and the first
// is hidden when the address names another.
const NO_SCRIPT =
  '[&:not([data-ready])>:not(:first-child):not(:has(:target))]:hidden [&:not([data-ready]):has(>:not(:first-child)_:target)>:first-child]:hidden'

/**
 * @param {Array<{ id: string, label: string, view: React.ReactNode }>} parts - each part's anchor,
 *   the words of its tab, and the part drawn, whose outermost element carries the anchor
 */
export default function Single({ parts, label, look, left }) {
  const { useLocation } = useRouting()
  const { hash } = useLocation()
  const [ready, setReady] = useState(false)
  const [current, setCurrent] = useState(parts[0].id)
  const ids = parts.map((part) => part.id).join(' ')

  useEffect(() => setReady(true), [])
  // The part the address names, when the page opens on it or a link on the page leads to it.
  useEffect(() => {
    const id = fragmentId(hash || window.location.hash)
    if (ids.split(' ').includes(id)) setCurrent(id)
  }, [hash, ids])

  const choose = (event, id) => {
    event.preventDefault()
    setCurrent(id)
    window.history.replaceState(window.history.state, '', `#${id}`)
  }

  return (
    <div>
      <div className="border-y border-border bg-section">
        <TabRow parts={parts} current={current} label={label} look={look} left={left} onChoose={choose} tabs={ready} />
      </div>
      <div data-ready={ready ? '' : undefined} className={NO_SCRIPT}>
        {parts.map((part) => (
          <div
            key={part.id}
            id={panelId(part.id)}
            role={ready ? 'tabpanel' : undefined}
            aria-labelledby={ready ? tabId(part.id) : undefined}
            hidden={ready && part.id !== current}
          >
            {part.view}
          </div>
        ))}
      </div>
    </div>
  )
}
