import { Actions } from '../../components/Action.jsx'
import Checklist from '../../components/Checklist.jsx'
import Figures from '../../components/Figures.jsx'
import Words from '../../components/Words.jsx'

/**
 * The words of a page's opening (Words' `opening` look) and what follows them: a short checklist,
 * up to two actions and figures. `display` sets the line as large as the site's opening; `center`
 * centres it all.
 */
export default function Opening({ icon, label, heading, subtitle, lede, checklist, links, figures, display = false, center = false }) {
  return (
    <Words look="opening" icon={icon} label={label} heading={heading} subtitle={subtitle} lede={lede} display={display} center={center}>
      <Checklist look="opening" entries={checklist} center={center} className="mt-7" />
      {links.length ? <Actions links={links} className={`mt-9 ${center ? 'justify-center' : ''}`} /> : null}
      <Figures look="opening" entries={figures} center={center} />
    </Words>
  )
}
