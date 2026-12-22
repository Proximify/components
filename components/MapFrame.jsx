import Photo from './Photo.jsx'

// Where a place is: OpenStreetMap's embed, which needs no account and no key, centred on the
// latitude and longitude an author pastes ("51.5205, -0.1537", the way a map app copies them) or a
// location's record holds. Without them the author's picture takes the map's place, and without
// either it draws nothing, so the section's details stand alone. It fills the box its section gives
// it. The embed marks one place at most. One copy, for every section with a map: a contact section's,
// a location's own, a finder's of one.

// How much of the map shows around the place, in degrees of latitude.
const SPAN = { street: 0.004, area: 0.012, city: 0.05 }

// A position, from what an author pastes, or from a record's numbers ({ lat, lng }).
export function parseCoordinates(value) {
  if (value && typeof value === 'object') {
    if (value.lat == null || value.lng == null || value.lat === '' || value.lng === '') return null
    return inRange(Number(value.lat), Number(value.lng))
  }
  const match = String(value || '').match(/^\s*(-?\d+(?:\.\d+)?)\s*[,;\s]\s*(-?\d+(?:\.\d+)?)\s*$/)
  if (!match) return null
  return inRange(parseFloat(match[1]), parseFloat(match[2]))
}

function inRange(lat, lng) {
  return Number.isFinite(lat) && Number.isFinite(lng) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180 ? { lat, lng } : null
}

const EMBED = 'https://www.openstreetmap.org/export/embed.html'
const box = (west, south, east, north) => [west, south, east, north].map((n) => n.toFixed(5)).join(',')

function embedUrl({ lat, lng }, zoom) {
  const d = SPAN[zoom] || SPAN.street
  return `${EMBED}?bbox=${box(lng - d * 1.6, lat - d, lng + d * 1.6, lat + d)}&layer=mapnik&marker=${lat},${lng}`
}

/** Whether there is anything to draw: a map at the position, or the picture in its place. */
export function hasVisual(coordinates, image) {
  return Boolean(parseCoordinates(coordinates) || image?.url)
}

// `title` names the map for a screen reader: the section's heading, else its labels' word for a
// map. `square` drops the corners, for a map that runs to the edges of the page. The position
// (`coordinates`) is centred and marked at the `zoom` asked.
export default function MapFrame({ coordinates, zoom, image, title, grayscale = false, square = false, className = '' }) {
  const where = parseCoordinates(coordinates)
  const src = where ? embedUrl(where, zoom) : null
  const corners = square ? 'rounded-none' : ''
  if (src) {
    return (
      <div className={`fit-photo ${corners} ${className}`}>
        <iframe
          title={title}
          src={src}
          loading="lazy"
          className={`absolute inset-0 h-full w-full border-0 ${grayscale ? 'grayscale transition-[filter] duration-700 hover:grayscale-0' : ''}`}
        />
      </div>
    )
  }
  if (image?.url) return <Photo image={image} className={`${corners} ${className}`} />
  return null
}
