import { AT, Brand, DesktopMenu } from './parts.jsx'

// The name centred in the bar with the tools at its end, and the menu centred under it.
export default function Below({ brand, homeLabel, items, route, navLabel, fits, tools }) {
  const at = AT[fits] || AT.lg
  return (
    <div className="fit-wrap">
      <div className="grid h-[var(--header-height)] grid-cols-[1fr_auto_1fr] items-center">
        <span />
        <Brand {...brand} homeLabel={homeLabel} center />
        <div className="justify-self-end">{tools}</div>
      </div>
      <DesktopMenu items={items} route={route} label={navLabel} className={`hidden justify-center pb-3 ${at.flex}`} />
    </div>
  )
}
