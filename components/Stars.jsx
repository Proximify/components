// A rating out of five, in the context's link colour. Its name is the section's own words.
const STAR = 'M10 1.5l2.6 5.6 6 .8-4.4 4.2 1.1 6.1L10 15.3l-5.3 2.9 1.1-6.1L1.4 7.9l6-.8Z'

export default function Stars({ value = 5, label, className = '' }) {
  const n = Math.max(0, Math.min(5, Math.round(Number(value) || 0)))
  if (!n) return null
  return (
    <svg viewBox="0 0 110 20" width="88" height="16" role="img" aria-label={label} className={`text-link ${className}`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} transform={`translate(${i * 22} 0)`} fill={i < n ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.2" d={STAR} />
      ))}
    </svg>
  )
}
