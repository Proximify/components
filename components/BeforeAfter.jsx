import { useCallback, useRef, useState } from 'react'
import { fill } from '../utils/words.js'

// The same shot before and after, with a divider the visitor drags across it: the frame never
// moves, so the only thing that changes is the work. The two pictures must be the same photograph
// (position, framing, light); both are cropped alike in the same box, so they meet at the seam.
//
// A real control: a slider a keyboard moves (arrows, Page Up and Down, Home, End), named in the
// section's words. Before any script runs it shows the before over half the after, a legible pair.
// A finger dragging sideways moves the divider and one moving up or down scrolls the page. In a
// row that itself scrolls sideways (`grip="handle"`), a finger moves the divider only from its
// handle, so the rest of the picture still swipes the row.
export default function BeforeAfter({ before, after, labels, name = '', className = '', corners = 'bottom', grip = 'anywhere' }) {
  const [pos, setPos] = useState(50)
  const [dragging, setDragging] = useState(false)
  const box = useRef(null)

  const setFromX = useCallback((clientX) => {
    const rect = box.current?.getBoundingClientRect()
    if (!rect?.width) return
    setPos(Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100)))
  }, [])

  const onPointerDown = (event) => {
    if (event.button !== 0) return
    if (grip === 'handle' && event.pointerType === 'touch' && !event.target.closest?.('[data-grip]')) return
    event.currentTarget.setPointerCapture?.(event.pointerId)
    setDragging(true)
    setFromX(event.clientX)
  }
  const onPointerMove = (event) => {
    if (dragging) setFromX(event.clientX)
  }
  const endDrag = (event) => {
    if (!dragging) return
    event.currentTarget.releasePointerCapture?.(event.pointerId)
    setDragging(false)
  }
  const onKeyDown = (event) => {
    const step = event.shiftKey ? 10 : 2
    const moves = {
      ArrowLeft: (p) => p - step,
      ArrowDown: (p) => p - step,
      ArrowRight: (p) => p + step,
      ArrowUp: (p) => p + step,
      PageDown: (p) => p - 10,
      PageUp: (p) => p + 10,
      Home: () => 0,
      End: () => 100,
    }
    const move = moves[event.key]
    if (!move) return
    event.preventDefault()
    setPos((p) => Math.min(100, Math.max(0, move(p))))
  }

  const shown = Math.round(pos)
  const what = name || after.alt || before.alt || ''

  return (
    <div
      ref={box}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onLostPointerCapture={endDrag}
      className={`fit-photo select-none ${dragging ? 'cursor-grabbing' : 'cursor-ew-resize'} ${className}`}
      style={{ touchAction: grip === 'handle' ? 'pan-x pan-y' : 'pan-y' }}
    >
      {/* The after underneath, the before laid over it and cut at the divider. */}
      <img src={after.url} alt={after.alt || ''} width={after.width} height={after.height} loading="lazy" decoding="async" draggable={false} />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <img src={before.url} alt={before.alt || ''} width={before.width} height={before.height} loading="lazy" decoding="async" draggable={false} className="absolute inset-0 h-full w-full object-cover" />
      </div>

      {labels.before ? <Corner side="left" edge={corners} hidden={pos < 18}>{labels.before}</Corner> : null}
      {labels.after ? <Corner side="right" edge={corners} hidden={pos > 82}>{labels.after}</Corner> : null}

      <div
        role="slider"
        tabIndex={0}
        data-grip=""
        aria-label={fill(labels.compare, { name: what })}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={shown}
        aria-valuetext={fill(labels.position, { before: shown, after: 100 - shown })}
        onKeyDown={onKeyDown}
        className="absolute inset-y-0 z-10 -ml-5 w-10 cursor-ew-resize focus-visible:[outline-offset:-3px]"
        style={{ left: `${pos}%`, touchAction: 'none' }}
      >
        <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-section shadow-[0_0_6px_color-mix(in_oklch,var(--heading)_45%,transparent)]" />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_0_0_3px_var(--section)] transition-transform ${dragging ? 'scale-110' : ''}`}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" focusable="false">
            <path d="M9 6l-5 6 5 6M15 6l5 6-5 6" />
          </svg>
        </span>
      </div>
    </div>
  )
}

// "Before" and "After" in the corners, fading as the divider reaches them.
function Corner({ side, edge, hidden, children }) {
  return (
    <span
      aria-hidden="true"
      className={`fit-tag pointer-events-none absolute border-transparent bg-section !text-[color:var(--heading)] transition-opacity duration-200 ${edge === 'top' ? 'top-3' : 'bottom-3'} ${side === 'left' ? 'left-3' : 'right-3'} ${hidden ? 'opacity-0' : ''}`}
    >
      {children}
    </span>
  )
}
