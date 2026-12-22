import { AT, Brand, DesktopMenu } from './parts.jsx'

// The name in the middle of the bar, the menu's first half on its left and the rest on its right,
// before the tools.
export default function Split({ brand, homeLabel, items, route, navLabel, fits, tools }) {
  const at = AT[fits] || AT.lg
  const half = Math.ceil(items.length / 2)
  return (
    <div className="fit-wrap grid h-[var(--header-height)] grid-cols-[1fr_auto_1fr] items-center gap-4">
      <DesktopMenu items={items.slice(0, half)} route={route} label={navLabel} className={`hidden justify-self-end ${at.block}`} />
      <div className={`justify-self-start ${at.center}`}><Brand {...brand} homeLabel={homeLabel} center /></div>
      <div className="flex items-center justify-end gap-2">
        <DesktopMenu items={items.slice(half)} route={route} label={navLabel} className={`hidden ${at.block}`} />
        {tools}
      </div>
    </div>
  )
}
