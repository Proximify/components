import { AT, Brand, DesktopMenu } from './parts.jsx'

// The bar in one row: the name, the menu on the right, in the centre or on the left beside the
// name (`menuAt`), and the tools at the end.
const WHERE = { right: 'ml-auto', center: 'mx-auto', left: 'ml-6 mr-auto' }

export default function Row({ brand, homeLabel, items, route, navLabel, fits, tools, menuAt }) {
  const at = AT[fits] || AT.lg
  return (
    <div className="fit-wrap flex h-[var(--header-height)] items-center gap-4">
      <Brand {...brand} homeLabel={homeLabel} />
      <DesktopMenu items={items} route={route} label={navLabel} className={`hidden ${at.block} ${WHERE[menuAt] || WHERE.right}`} />
      <div className={`ml-auto ${at.ml0}`}>{tools}</div>
    </div>
  )
}
