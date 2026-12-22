// Someone's portrait, round or square, or a lit disc with their initials where there is none.
function initials(name) {
  return String(name || '')
    .split(/[\s-]+/)
    .map((part) => part.replace(/[^\p{L}]/gu, '')[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

const BOX = {
  sm: 'h-12 w-12 text-base',
  md: 'h-16 w-16 text-xl',
  lg: 'h-28 w-28 text-4xl sm:h-36 sm:w-36 sm:text-5xl',
  xl: 'h-40 w-40 text-5xl sm:h-52 sm:w-52 sm:text-6xl',
}

export default function Monogram({ name, photo, size = 'md', className = '', eager = false }) {
  const box = BOX[size] || BOX.md
  if (photo) {
    const url = typeof photo === 'string' ? photo : photo.url
    return (
      <img
        src={url}
        alt=""
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
        decoding="async"
        className={`fit-person shrink-0 rounded-full object-cover ${box} ${className}`}
      />
    )
  }
  return (
    <span aria-hidden="true" className={`fit-monogram inline-flex shrink-0 items-center justify-center rounded-full font-display [font-weight:var(--fit-title-weight,600)] ${box} ${className}`}>
      {initials(name)}
    </span>
  )
}
