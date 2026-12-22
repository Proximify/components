import { Fragment, useEffect, useRef, useState } from 'react'
import TabRow from './TabRow.jsx'
import { fragmentId, motion, reach } from './scroll.js'

// Every part, one under another, under a bar of tabs that stays in view while they do (sticky in
// the box that holds them, under whatever is stuck above it, the runtime's `--uw-sticky-top`). The
// bar marks the part being read; a tab scrolls its part to just under the bar, and the address names
// the part, so it can be shared. A link to a part, from the address or the page, lands under the bar
// too (each part's scroll margin). Without scripts each tab is a plain link to its part.

const PARTS = '[&>[id]]:[scroll-margin-top:calc(var(--uw-sticky-top,0px)+var(--fit-tabs-bar,4rem))]!'

/**
 * @param {Array<{ id: string, label: string, view: React.ReactNode }>} parts - each part's anchor,
 *   the words of its tab, and the part drawn, whose outermost element carries the anchor
 */
export default function Stacked({ parts, label, look, left }) {
  const bar = useRef(null)
  const [current, setCurrent] = useState(parts[0].id)
  const [height, setHeight] = useState(null)
  // A part the reader asked for stays marked while the page travels to it.
  const asked = useRef(null)
  const ids = parts.map((part) => part.id).join(' ')

  useEffect(() => {
    const list = ids.split(' ')
    let frame = 0
    let rest = 0
    const read = () => {
      frame = 0
      setHeight(bar.current?.offsetHeight || null)
      if (asked.current) return setCurrent(asked.current)
      const line = reach(bar.current) + 8
      let at = list[0]
      for (const id of list) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) at = id
      }
      setCurrent(at)
    }
    const onScroll = () => {
      window.clearTimeout(rest)
      rest = window.setTimeout(() => {
        asked.current = null
        read()
      }, 160)
      if (!frame) frame = window.requestAnimationFrame(read)
    }
    read()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
      window.clearTimeout(rest)
    }
  }, [ids])

  // Scroll a part to just under the bar, and mark its tab.
  const show = (id, behavior) => {
    const el = document.getElementById(id)
    if (!el) return false
    asked.current = id
    setCurrent(id)
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - reach(bar.current) + 1, behavior })
    return true
  }

  // A page opened on a part (`/menu#section-wine`) is scrolled to it before the site's fonts arrive,
  // which can change the height of what is above it and of the bar: once they are in, the part is set
  // under the bar again.
  useEffect(() => {
    const id = fragmentId(window.location.hash)
    if (!ids.split(' ').includes(id)) return undefined
    let gone = false
    const settled = document.fonts?.ready || Promise.resolve()
    settled.then(() => window.requestAnimationFrame(() => window.requestAnimationFrame(() => !gone && show(id, 'auto'))))
    return () => {
      gone = true
    }
  }, [ids])

  const go = (event, id) => {
    if (!show(id, motion())) return
    event.preventDefault()
    window.history.replaceState(window.history.state, '', `#${id}`)
  }

  return (
    <div style={height ? { '--fit-tabs-bar': `${height}px` } : undefined}>
      <div ref={bar} className="sticky top-[var(--uw-sticky-top,0px)] z-10 border-y border-border bg-section">
        <TabRow parts={parts} current={current} label={label} look={look} left={left} onChoose={go} nav />
      </div>
      <div className={PARTS}>
        {parts.map((part) => (
          <Fragment key={part.id}>{part.view}</Fragment>
        ))}
      </div>
    </div>
  )
}
