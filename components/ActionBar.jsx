import Action from './Action.jsx'

// On a phone, the site's main action stays within reach at the foot of the screen: the link the
// section gives it, drawn as the main button, in the words the author wrote for it. From a tablet
// up it steps aside.
export default function ActionBar({ link }) {
  if (!link?.href || !link?.label) return null
  return (
    <div className="context-dark fixed inset-x-0 bottom-0 z-40 border-t border-border bg-section px-4 py-2.5 md:hidden">
      <Action link={link} className="w-full" />
    </div>
  )
}
