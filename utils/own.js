import { declaredKeys, fillDeclaredKeys } from '@uniweb/core'

// A section that shows what its author wrote, or one record in its place when it asks for one: a
// contact section showing one of the locations, a request form about a person, a timetable of one
// place's classes. The section asks with a fetch of its own — `fetch: studios` in its frontmatter —
// and on a record's own page a fetch of the page's own query brings that page's record (`current:
// only` is the default), so the page made for each studio shows that studio.
//
// A record that reached the section any other way is not one it asked for. A page's query reaches
// every section of the page, and fills a key that holds one record with the query's first record
// (data-fetching.md § What a section receives): the first studio of a list, on the list's page. So
// what a key holds cannot say whether the section asked for it; only the section's own fetch can.
// Which of a type's keys its own fetch fills is core's one rule (`fillDeclaredKeys`): a fetch fills
// the key it names (`as:`, its query's name by default), else the section's first still-empty key of
// its query's schema, in the order its meta.js declares them.

/**
 * The keys a section's own fetch fills, among a type's record keys.
 *
 * @param {object} block - the section's block; its own fetch is `block.fetch`
 * @param {object} keys - the type's record keys, as its meta.js declares them and in that order
 * @returns {Set<string>}
 */
export function ownKeys(block, keys) {
  if (!block?.fetch) return new Set()
  const queries = block.website?.config?.queries ?? null
  return new Set(fillDeclaredKeys(declaredKeys(keys), [block.fetch], { queries }).keys())
}

/**
 * The one record each record key holds, where the section's own fetch brought it, else null:
 * `{ location: {…}, person: null }`. A key that holds a list is left out, since it holds no one
 * record.
 */
export function ownRecords(content, block, keys) {
  const own = ownKeys(block, keys)
  const out = {}
  for (const key of Object.keys(keys)) {
    const value = content?.data?.[key]
    out[key] = own.has(key) && value && typeof value === 'object' && !Array.isArray(value) ? value : null
  }
  return out
}
