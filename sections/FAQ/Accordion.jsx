import { useId } from 'react'
import { H3, Span } from '@uniweb/kit'
import Glyph from '../../components/Glyph.jsx'
import Answer from './Answer.jsx'

// The questions beside the opening, which stays in view, each opening its answer one at a time
// (the details share a name), under its group's heading when it has one.
export default function Accordion({ head, ask, groups, block, parts }) {
  const uid = useId()
  return (
    <div className="fit-wrap grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
      <div className="lg:sticky lg:top-[calc(var(--uw-sticky-top,0px)+2rem)] lg:self-start">
        {head}
        {ask}
      </div>
      <div>
        {groups.map((group, g) => (
          <div key={g} className={g ? 'mt-10' : ''}>
            {group.name ? <Span text={group.name} className="fit-label mb-2" /> : null}
            <div className="border-t border-border">
              {group.questions.map((question, i) => (
                <details key={i} name={`${uid}-faq`} className="group border-b border-border">
                  <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 [&::-webkit-details-marker]:hidden">
                    <H3 text={question.question} className="fit-title !text-[1.3rem]" />
                    <Glyph name="chevron" size={24} className="shrink-0 text-link transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="pb-6 pr-10">
                    <Answer question={question} block={block} parts={parts} />
                  </div>
                </details>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
