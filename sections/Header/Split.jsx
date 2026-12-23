import { AT, Brand, DesktopMenu } from './parts.jsx'

// The name in the middle of the bar, the menu's first half on its left and the rest on its right,
// before the tools. Below the width the menu fits, the name starts the bar and the tools end it.
export default function Split({ brand, homeLabel, items, route, navLabel, fits, tools }) {
  const at = AT[fits] || AT.lg
  const half = Math.ceil(items.length / 2)
  return (
    <div className={`fit-wrap flex h-[var(--header-height)] grid-cols-[1fr_auto_1fr] items-center justify-between gap-4 ${at.grid}`}>
      <DesktopMenu items={items.slice(0, half)} route={route} label={navLabel} className={`hidden justify-self-end ${at.block}`} />
      <div className={`max-sm:min-w-0 ${at.center}`}><Brand {...brand} homeLabel={homeLabel} center /></div>
      <div className="flex items-center justify-end gap-2">
        <DesktopMenu items={items.slice(half)} route={route} label={navLabel} className={`hidden ${at.block}`} />
        {tools}
      </div>
    </div>
  )
}
