import { Render } from '@uniweb/kit'
import { textParts } from '../../components/Versions.jsx'
import { textWithVersions } from '../../utils/content.js'

// An answer as its author wrote it: its paragraphs and its lists in their order, a numbered list
// numbered, drawn by kit from the section's sequence (`answersOf`, index.jsx); a picture in it with its
// version for a dark place, and what the foundation draws its own way (components/Versions.jsx).
export default function Answer({ question, block, parts }) {
  if (!question.answer?.length) return null
  return (
    <div className="fit-rich fit-copy space-y-3">
      <Render content={{ sequence: textWithVersions(question.answer) }} block={block} components={textParts(parts)} />
    </div>
  )
}
