import { useEffect, useRef, useState } from 'react'
import Mark from './Mark.jsx'

// A strip that moves slowly, from edge to edge of the window, holding its marks twice so the loop
// has no seam. It stops while a pointer or the keyboard is on it, and its button stops it for good
// (`labels.pause`, `labels.play` name the button); it stands still, wrapped into lines, for a
// visitor who asks for less motion. It moves once the page's script runs.
export default function Strip({ opening, marks, labels }) {
  const track = useRef(null)
  const motion = useRef(null)
  const stopped = useRef(false)
  const [held, setHeld] = useState(false)

  useEffect(() => {
    const el = track.current
    if (!el || typeof el.animate !== 'function') return undefined
    const still = typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null
    let animation = null
    const start = () => {
      animation?.cancel()
      animation = null
      if (still?.matches) return
      // The same pace whatever the number of marks: about 40 pixels a second.
      const duration = Math.max(20000, (el.scrollWidth / 2) * 25)
      animation = el.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-50%)' }], { duration, iterations: Infinity })
      if (stopped.current) animation.pause()
    }
    start()
    motion.current = {
      pause: () => animation?.pause(),
      play: () => {
        if (!stopped.current) animation?.play()
      },
    }
    still?.addEventListener?.('change', start)
    return () => {
      still?.removeEventListener?.('change', start)
      animation?.cancel()
      motion.current = null
    }
  }, [marks.length])

  const toggle = () => {
    stopped.current = !stopped.current
    setHeld(stopped.current)
    if (stopped.current) motion.current?.pause()
    else motion.current?.play()
  }

  const list = (copy) => (
    <ul
      aria-hidden={copy || undefined}
      inert={copy || undefined}
      className={`flex shrink-0 items-center gap-12 pr-12 motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-6 motion-reduce:pr-0 ${copy ? 'motion-reduce:hidden' : ''}`}
    >
      {marks.map((mark, i) => (
        <li key={i} className="shrink-0">
          <Mark mark={mark} />
        </li>
      ))}
    </ul>
  )

  return (
    <div>
      {opening ? <div className="fit-wrap">{opening}</div> : null}
      <div
        className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,currentColor_6%,currentColor_94%,transparent)] motion-reduce:px-[var(--page-gutter)] motion-reduce:[mask-image:none]"
        onPointerEnter={() => motion.current?.pause()}
        onPointerLeave={() => motion.current?.play()}
        onFocus={() => motion.current?.pause()}
        onBlur={() => motion.current?.play()}
      >
        <div ref={track} className="flex w-max motion-reduce:w-auto motion-reduce:justify-center">
          {list(false)}
          {list(true)}
        </div>
      </div>
      <div className="fit-wrap mt-5 flex justify-end motion-reduce:hidden">
        <button
          type="button"
          onClick={toggle}
          aria-label={held ? labels.play : labels.pause}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-subtle hover:border-[color:var(--heading)] hover:text-heading"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
            <path d={held ? 'M7 4.5v15l12.5-7.5Z' : 'M6 4h4v16H6Z M14 4h4v16h-4Z'} />
          </svg>
        </button>
      </div>
    </div>
  )
}
