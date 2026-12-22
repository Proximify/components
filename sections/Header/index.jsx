import { isSearchEnabled, useActiveRoute, useMobileMenu, useScrolled, useWebsite } from '@uniweb/kit'
import { isProfile } from '../../components/ContactGroups.jsx'
import { localesOf } from '../../utils/locales.js'
import { words } from '../../utils/words.js'
import Below from './Below.jsx'
import { menuItems, roomFor } from './entries.js'
import { Frame, PhoneMenu, Tools } from './parts.jsx'
import { useRoom } from './room.js'
import Row from './Row.jsx'
import Split from './Split.jsx'
import LABELS from './labels.js'
import { logoOf } from '../../utils/content.js'

// The bar at the top of every page. The front desk reads the name, the logo, the links and the
// menu the author wrote, or the site's pages, and the arrangement; each arrangement is a worker
// (Row, Split, Below) set in the bar's box with the phone's menu under it.
const ARRANGEMENTS = { right: Row, center: Row, left: Row, split: Split, below: Below }

export default function Header({ content, params, block }) {
  const { website } = useWebsite()
  const { route } = useActiveRoute()
  const labels = words(content, LABELS)
  const menu = useMobileMenu()
  const scrolled = useScrolled(24)
  const items = menuItems(content, website)
  const [action, ...others] = content.links
  const links = others.filter((link) => link && !isProfile(link))
  const profiles = others.filter((link) => link && isProfile(link))
  const locales = localesOf(website)
  // Everything the bar says, so that it is measured afresh when an author changes a word of it.
  const said = [content.title, content.subtitle, ...[...items, ...content.links].map((entry) => entry?.label), ...locales.map((locale) => locale.name)].join('|')
  const [bar, fits] = useRoom(roomFor(items), said)
  // Over the page's opening, the header is see-through and takes the opening's theme, so a light
  // header over a dark picture still reads.
  const next = block.getNextBlockInfo()
  const over = next?.underHeader && !scrolled && !menu.isOpen
  const Arrangement = ARRANGEMENTS[params.layout] || Row

  const tools = (
    <Tools
      fits={fits}
      action={action}
      links={links}
      profiles={profiles}
      locales={locales}
      labels={labels}
      search={params.search !== 'never' && isSearchEnabled()}
      website={website}
      menuOpen={menu.isOpen}
      onMenu={menu.toggle}
    />
  )

  return (
    <Frame ref={bar} over={over} theme={next?.theme}>
      <Arrangement
        brand={{ name: content.title, line: content.subtitle, logo: logoOf(content.images) }}
        homeLabel={labels.home}
        items={items}
        route={route}
        navLabel={labels.nav}
        fits={fits}
        tools={tools}
        menuAt={params.layout}
      />
      <PhoneMenu fits={fits} items={items} action={action} links={links} profiles={profiles} locales={locales} labels={labels} open={menu.isOpen} onClose={menu.close} />
    </Frame>
  )
}
