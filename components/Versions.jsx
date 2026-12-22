import { SequenceElement } from '@uniweb/kit'

// A picture and its dark version (`picturesOf`, utils/content.js), each drawn where it belongs: the
// dark one where the place is dark, the other everywhere else (styles.css § A picture's two
// versions). The dark one stands in for the picture: its own file, and the picture's words and size.

/** `className`, and the class of the version it draws when it is one of two. */
export const withVersion = (className, version) => [className, version].filter(Boolean).join(' ')

/** The dark version of a picture, as the picture it stands in for. */
export function darkOf(picture) {
  const { role, ...dark } = picture.dark
  return {
    ...dark,
    kind: picture.kind || dark.kind,
    alt: picture.alt,
    caption: picture.caption,
    width: dark.width ?? picture.width,
    height: dark.height ?? picture.height,
    loading: 'lazy',
  }
}

/**
 * Draws a picture, or a list whose first entry is one (`picture`), with `draw(picture, version)`:
 * once as it is when it has no dark version, else twice, its two versions with the class each
 * shows by. The dark one loads only where it shows.
 */
export default function Versions({ picture, children: draw }) {
  const first = Array.isArray(picture) ? picture[0] : picture
  if (!first?.dark) return draw(picture, '')
  return (
    <>
      {draw(first, 'fit-for-light')}
      {draw(darkOf(first), 'fit-for-dark')}
    </>
  )
}

/** A picture's `<img>`, and its dark version's beside it. */
export function Img({ image, alt, className = '', loading, fetchPriority, ...props }) {
  if (!image?.url) return null
  return (
    <Versions picture={image}>
      {(picture, version) => (
        <img
          src={picture.url}
          alt={alt ?? picture.alt ?? ''}
          width={picture.width}
          height={picture.height}
          loading={version === 'fit-for-dark' ? 'lazy' : loading}
          fetchPriority={version === 'fit-for-dark' ? undefined : fetchPriority}
          className={withVersion(className, version) || undefined}
          {...props}
        />
      )}
    </Versions>
  )
}

/**
 * A picture in a text and its dark version (`textWithVersions`, utils/content.js), each drawn as kit
 * draws a picture, in a box that shows it where it belongs; any other picture as kit draws it. Handed
 * to kit's `Prose` or `Render` as their `components`.
 */
function TextPicture({ element, block }) {
  if (!element.attrs?.dark) return <SequenceElement element={element} block={block} />
  const { dark, ...attrs } = element.attrs
  return (
    <>
      <div className="fit-for-light">
        <SequenceElement element={{ ...element, attrs }} block={block} />
      </div>
      <div className="fit-for-dark">
        <SequenceElement element={{ ...element, attrs: darkOf(element.attrs) }} block={block} />
      </div>
    </>
  )
}
export const TEXT_PICTURES = { image: TextPicture }

/**
 * What a section's text is drawn with, handed to kit's `Prose` or `Render` as their `components`: the
 * library's pictures, and over them the `parts` a foundation hands a type, for what it draws in a text
 * its own way, such as a diagram for a block of Mermaid. Everything else is kit's. A type that draws
 * text (Editorial, FAQ, Article, and a record's long text) takes `parts` and passes it here.
 *
 * @param {Object} [parts] - kit's `components`, by element type
 * @returns {Object}
 */
export function textParts(parts) {
  return parts ? { ...TEXT_PICTURES, ...parts } : TEXT_PICTURES
}
