import { getLocaleLabel } from '@uniweb/kit'

// The site's languages for a language switch, as the Header and the Footer draw one: each its code,
// its name in its own language, the address of the page being read in it, and whether it is the
// language being read. None on a site in one language.
export function localesOf(website) {
  if (!website?.hasMultipleLocales?.()) return []
  const active = website.getActiveLocale()
  return website.getLocales().map((locale) => ({
    code: locale.code,
    name: getLocaleLabel(locale),
    href: website.getLocaleUrl(locale.code),
    active: locale.code === active,
  }))
}
