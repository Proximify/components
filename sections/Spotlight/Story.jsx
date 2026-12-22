import { Actions } from '../../components/Action.jsx'
import Checklist from '../../components/Checklist.jsx'
import Words from '../../components/Words.jsx'

/**
 * The words of the one thing (Words' `spotlight` look): a label, the heading, a line under it, a line
 * in someone's own words set large, the story, its points and up to two links. `center` centres it.
 */
export default function Story({ label, heading, subtitle, quote, lede, points, links, center = false }) {
  return (
    <Words look="spotlight" label={label} heading={heading} subtitle={subtitle} quote={quote} lede={lede} center={center}>
      <Checklist look="ruled" entries={points} center={center} className="mt-6" />
      <Actions links={links} className={`mt-8 ${center ? 'justify-center' : ''}`} />
    </Words>
  )
}
