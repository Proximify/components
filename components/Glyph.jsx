// The foundation's own small icons, drawn inline so an icon is in the page from the first render.
// Strokes take the current text colour. A glyph with a `title` is named for a screen reader; the
// title is always a word from the section's labels, never one written here.
const PATHS = {
  pin: 'M12 21s-7-6.1-7-11.5A7 7 0 0 1 19 9.5C19 14.9 12 21 12 21Z M12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  locate: 'M12 2v3 M12 19v3 M2 12h3 M19 12h3 M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z M12 13.2a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4Z',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z M20.5 20.5 16 16',
  arrow: 'M4 12h15 M13 6l6 6-6 6',
  back: 'M20 12H5 M11 6l-6 6 6 6',
  menu: 'M3 6h18 M3 12h18 M3 18h18',
  close: 'M5 5l14 14 M19 5 5 19',
  chevron: 'M6 9l6 6 6-6',
  phone: 'M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z',
  mail: 'M3 6h18v12H3Z M3 7l9 6 9-6',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M12 7v5l3 2',
  flame: 'M12 22a6.5 6.5 0 0 0 6.5-6.5c0-3.2-2-5.2-3.2-7.5-.8 1.6-1.6 2.3-2.6 2.8.4-3-.7-6-3.2-8.3-.2 3.7-4 5.8-4 11.2A6.5 6.5 0 0 0 12 22Z',
  check: 'M4 12.5l5 5L20 6.5',
  external: 'M14 4h6v6 M20 4l-9 9 M18 14v6H4V6h6',
  calendar: 'M4 6h16v14H4Z M4 10h16 M8 3v4 M16 3v4',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z M4 21a8 8 0 0 1 16 0',
  sun: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z M12 2v2 M12 20v2 M4.9 4.9l1.4 1.4 M17.7 17.7l1.4 1.4 M2 12h2 M20 12h2 M4.9 19.1l1.4-1.4 M17.7 6.3l1.4-1.4',
  moon: 'M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z',
  globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M3 12h18 M12 3a14 14 0 0 1 0 18 M12 3a14 14 0 0 0 0 18',
  quote: 'M9 7H5v6h4v4l-2 2 M19 7h-4v6h4v4l-2 2',
  file: 'M14 3H6v18h12V7Z M14 3v4h4 M9 12h6 M9 16h6',
  play: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M10 8.5v7l6-3.5Z',
  slides: 'M3 4h18 M4 4v11h16V4 M12 15v3 M8 21l4-3 4 3',
}

export default function Glyph({ name, size = 20, className = '', title }) {
  const d = PATHS[name] || ''
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <path d={d} />
    </svg>
  )
}
