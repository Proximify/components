import { stripTags } from '@uniweb/kit'
import Action from '../../components/Action.jsx'
import Head from '../../components/Head.jsx'
import Accordion from './Accordion.jsx'
import Answers from './Answers.jsx'

// Questions and their answers: one at a time beside the opening, two columns of answers in full,
// or a plain list. Each arrangement is a worker beside this file, told what it needs.
const ARRANGEMENTS = {
  accordion: { Worker: Accordion },
  columns: { Worker: Answers, columns: true },
  list: { Worker: Answers },
}

// A question: the group it belongs to, the question, and its answer as written (`answersOf`).
const questionOf = (item, answer) => ({ group: item.pretitle, question: item.title, answer })

// Each answer as its author wrote it, in order: what follows its question's heading in the section's
// sequence, up to the next heading. The parser starts an item at its heading and an answer holds none,
// so that is the whole answer, its lists where they stand and numbered ones numbered, which an item's
// grouped fields keep neither of (receiving-content.md § Two views). A heading that is no item's
// question, a group's label or the section's own lines, ends the answer before it.
function answersOf(sequence, items) {
  const answers = items.map(() => [])
  let at = -1
  let next = 0
  for (const element of sequence || []) {
    if (element?.type === 'heading') {
      const asks = next < items.length && stripTags(element.text || '') === stripTags(items[next].title || '')
      at = asks ? next++ : -1
    } else if (at >= 0) {
      answers[at].push(element)
    }
  }
  return answers
}

// Consecutive questions that name the same group sit under its heading.
function grouped(questions) {
  const groups = []
  for (const question of questions) {
    const name = question.group || ''
    const last = groups[groups.length - 1]
    if (last && stripTags(last.name) === stripTags(name)) last.questions.push(question)
    else groups.push({ name, questions: [question] })
  }
  return groups
}

export default function FAQ({ content, params, block, parts }) {
  const { Worker, columns = false } = ARRANGEMENTS[params.layout] || ARRANGEMENTS.accordion
  const ask = content.links[0]
  const answers = answersOf(content.sequence, content.items)
  return (
    <Worker
      head={<Head pretitle={content.pretitle} title={content.title} lede={content.paragraphs[0]} />}
      ask={ask ? <Action link={ask} arrow className="mt-8" /> : null}
      groups={grouped(content.items.map((item, i) => questionOf(item, answers[i])))}
      columns={columns}
      block={block}
      parts={parts}
    />
  )
}

// The section's band, on its wrapper (styles.css § Page frame).
FAQ.className = 'fit-band'
