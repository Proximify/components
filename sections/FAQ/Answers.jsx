import { H3, Span } from '@uniweb/kit'
import Answer from './Answer.jsx'

// Every answer in full under the opening, group by group: in two columns (`columns`), or as a list.
export default function Answers({ head, ask, groups, columns = false, block, parts }) {
  return (
    <div className="fit-wrap">
      {head}
      {groups.map((group, g) => (
        <div key={g} className="mt-12">
          {group.name ? <Span text={group.name} className="fit-label mb-2" /> : null}
          <div className={`border-t border-border ${columns ? 'grid gap-x-14 md:grid-cols-2' : 'max-w-3xl'}`}>
            {group.questions.map((question, i) => (
              <div key={i} className="border-b border-border py-7">
                <H3 text={question.question} className="fit-title mb-3" />
                <Answer question={question} block={block} parts={parts} />
              </div>
            ))}
          </div>
        </div>
      ))}
      {ask}
    </div>
  )
}
