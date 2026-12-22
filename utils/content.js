// From a section's content, as the parser hands it over, to the props a worker takes: the front
// desks' translations that more than one section makes. Workers never read the content's shape;
// these are the one place a section's lists and items become their entries.

/**
 * A section's list (`content.lists[0]`) as checklist entries: each its first line, or its link alone,
 * and the icon its author wrote on it — on a line that is a link alone, the parser gives the icon
 * before the link to the link (`iconBefore`).
 */
export function checklistOf(list) {
  return (Array.isArray(list) ? list : []).map((entry) => ({
    text: entry?.paragraphs?.[0],
    link: entry?.links?.[0],
    icon: entry?.icons?.[0] || entry?.links?.[0]?.iconBefore || null,
  }))
}

/** A section's items as figures: each item's heading the figure, its first line what it counts, its second a note. */
export function figuresOf(items) {
  return (Array.isArray(items) ? items : []).map((item) => ({ figure: item?.title, label: item?.paragraphs?.[0], note: item?.paragraphs?.[1], icon: item?.icons?.[0] }))
}

// The entries of a list as lines and links: each its links, when it holds nothing else, or its words.
const listed = (list) =>
  (Array.isArray(list) ? list : []).flatMap((entry) => (entry?.paragraphs?.length ? [{ text: entry.paragraphs[0] }] : (entry?.links || []).map((link) => ({ link }))))

/**
 * What stands under an item's heading, each a line (`text`) or a link (`link`): its lines, its links,
 * then what its author wrote as a list. So a footer's column or a contact group reads the same with
 * its links one under another or as a list.
 */
export function entriesOf(item) {
  return [
    ...(item?.paragraphs || []).map((text) => ({ text })),
    ...(item?.links || []).map((link) => ({ link })),
    ...(item?.lists || []).flatMap(listed),
  ]
}

/** The links among an item's entries (`entriesOf`). */
export const linksOf = (item) => entriesOf(item).flatMap((entry) => entry.link || [])

/** A section's items as contact groups — Address, Hours, Contact — each a heading with its lines and links. */
export function groupsOf(items) {
  return (Array.isArray(items) ? items : []).map((item) => ({
    heading: item?.title,
    icon: item?.icons?.[0],
    lines: entriesOf(item).flatMap((entry) => entry.text ?? []),
    links: linksOf(item),
  }))
}

/**
 * A data block wherever the author wrote it: before the section's first heading it is the section's
 * own; after one the parser files it with that heading's item — the end of a section of groups is
 * the usual place. The section's own comes first, then the earliest item's.
 */
export function writtenBlock(content, key) {
  return content?.data?.[key] ?? content?.items?.find((item) => item?.data?.[key] != null)?.data[key] ?? null
}

/**
 * A section's pictures, each with its dark version when it has one. A picture marked `{role=dark}`
 * is the dark version of the picture written before it, made for a dark place: the dark scheme, or a
 * section on a dark surface. It comes as that picture's `dark` and leaves the list, so a section
 * that shows every picture shows each once, and a gallery's two pictures stay a before and after
 * only when they are two. The spelling is the one the framework's docs give (*Words over a
 * picture*). Takes `content.images` or `content.media`, whose videos and insets pass as they are; a
 * dark version with no picture before it is a picture like any other.
 */
export function picturesOf(list) {
  const out = []
  for (const entry of Array.isArray(list) ? list : []) {
    const last = out[out.length - 1]
    const before = last && (!last.kind || last.kind === 'image') && !last.dark
    if (entry?.role === 'dark' && before) out[out.length - 1] = { ...last, dark: entry }
    else out.push(entry)
  }
  return out
}

/**
 * A header's or a footer's logo, with its dark version: written `{role=logo-light}` and
 * `{role=logo-dark}`, or as a picture and its `{role=dark}` (`picturesOf`). One of the two alone is
 * the logo in every look.
 */
export function logoOf(images) {
  const list = Array.isArray(images) ? images : []
  const light = list.find((image) => image?.role === 'logo-light' && image.url)
  const dark = list.find((image) => image?.role === 'logo-dark' && image.url)
  if (light && dark) return { ...light, dark }
  return light || dark || picturesOf(list.filter((image) => image?.url))[0] || null
}

/**
 * A text's pictures with their dark versions (`picturesOf`), in the text: a picture marked
 * `{role=dark}` goes with the picture before it, as its `attrs.dark`, and leaves the text.
 */
export function textWithVersions(sequence) {
  if (!Array.isArray(sequence)) return sequence
  const out = []
  let last = -1
  for (const element of sequence) {
    if (element?.type === 'image' && element.attrs?.role === 'dark' && last >= 0 && !out[last].attrs?.dark) {
      out[last] = { ...out[last], attrs: { ...out[last].attrs, dark: element.attrs } }
      continue
    }
    if (element?.type === 'image') last = out.length
    out.push(element)
  }
  return out
}

/** The first of a list's pictures (`picturesOf`), with its dark version, or null when it has none. */
export function firstPicture(list) {
  const first = picturesOf(list)[0]
  return first?.url ? first : null
}
