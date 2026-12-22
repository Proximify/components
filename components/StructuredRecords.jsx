import { StructuredData, recordStructuredData, useWebsite } from '@uniweb/kit'
import { siteCurrency } from './Price.jsx'

// A section's standard records, stated for search engines and assistants in schema.org's words,
// through kit (`recordStructuredData`, the mappings of `@uniweb/schemas/structured-data`): a
// location as a business with its address and opening hours, an event with its dates and place, a
// product with its price in the site's currency (components/Price.jsx). A record's own page is its
// address, so one record shown on two pages is one node to whoever reads them. Only records are
// stated, never an author's written entries, which name no standard type.
//
// ⛔ No record is said to be its page's main subject (kit's `main`): that is a fact about where a
// section is, and a section renders from what it is given, never from where it is.
export default function StructuredRecords({ block, type, records }) {
  const { website } = useWebsite()
  const list = (Array.isArray(records) ? records : [records]).filter((record) => record && typeof record === 'object')
  if (!list.length) return null
  const currency = siteCurrency(website)
  const nodes = list
    .map((record) => recordStructuredData(block, type, record, { currency, url: typeof record.$route === 'string' && record.$route ? record.$route : undefined }))
    .filter(Boolean)
  if (!nodes.length) return null
  return <StructuredData data={nodes.length === 1 ? nodes[0] : nodes} />
}
