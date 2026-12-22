import { useMemo } from 'react'
import { P } from '@uniweb/kit'
import Action from '../../components/Action.jsx'
import Checklist from '../../components/Checklist.jsx'
import { ProfileLink, Ways, isProfile } from '../../components/ContactGroups.jsx'
import Form, { useFormReady } from '../../components/Form.jsx'
import Head from '../../components/Head.jsx'
import { checklistOf, groupsOf } from '../../utils/content.js'
import { ownRecords } from '../../utils/own.js'
import { fill, words } from '../../utils/words.js'
import KEYS from './keys.js'
import LABELS from './labels.js'

// A request the author designs — a booking, a table, a quote, a question, an application — sent
// through the form engine (components/Form.jsx), with its reason beside it or above it: the heading,
// what the request is about, why to write, the points (components/Checklist.jsx), the ways to reach
// the business (components/ContactGroups.jsx `Ways`) and its links, profiles as their icons.
//
// What a request is about is a record the section's own fetch names (utils/own.js): a person, a
// place or a service. The form says so in the section's words ("With Camille", "At Harbourfront"),
// and its name goes with what is sent. A record a fetch of the page hands the section is not one
// it asked for, and is left alone.
//
// With nowhere to send it, the form is left out: what stands without it is the reason with its
// points, its ways to reach the business and its links; a section with none of those draws nothing,
// since a heading and a reason alone would promise a form that is not there.

// The records a request can be about, each with the word that names it: with a person, at a
// place, about a service.
const SUBJECTS = [
  { key: 'person', word: 'with' },
  { key: 'location', word: 'at' },
  { key: 'service', word: 'about' },
]

const nameOf = (record) => String(record?.name ?? record?.brief?.name ?? '').trim()

/** The reason beside or above the form: its words, and the ways to reach the business. */
function Reason({ label, heading, subject, paragraphs, points, ways, others, profiles, center = false, beside = false }) {
  return (
    <div className={center ? 'mx-auto max-w-2xl text-center' : ''}>
      <Head pretitle={label} title={heading} center={center} />
      {subject ? <p className="fit-title mt-6 !text-[color:var(--link)]">{subject}</p> : null}
      {paragraphs.length ? (
        <div className="mt-5 space-y-3">
          {paragraphs.map((text, i) => <P key={i} text={text} className={`fit-copy ${center ? 'mx-auto' : ''}`} />)}
        </div>
      ) : null}
      <div className={center ? 'mx-auto max-w-md text-left' : ''}>
        {points.length ? <Checklist look="reason" entries={points} className="mt-6" /> : null}
        {ways.length ? <Ways groups={ways} className={`mt-10 ${beside ? 'lg:grid-cols-1' : ''}`} /> : null}
      </div>
      {others.length || profiles.length ? (
        <div className={`mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 ${center ? 'justify-center' : ''}`}>
          {others.map((link, i) => <Action key={`${link.href}-${i}`} link={link} kind="go" />)}
          {profiles.map((link, i) => <ProfileLink key={`${link.href}-${i}`} link={link} look="plain" />)}
        </div>
      ) : null}
    </div>
  )
}

export default function RequestForm({ content, params, block }) {
  const labels = words(content, LABELS)
  const ready = useFormReady(block)
  const links = content.links || []
  const profiles = links.filter(isProfile)
  const others = links.filter((link) => !isProfile(link))
  const points = checklistOf(content.lists?.[0])
  const ways = groupsOf(content.items).filter((group) => group.heading || group.links.length || group.lines.length)

  // A form with no fields written — a Request Form just added — asks for a name, an email and a
  // message, in the section's words, so it sends from the start. A form block replaces them. Kept
  // from render to render, since a new list would start the form over.
  const written = content.data?.form
  const { nameField, emailField, messageField } = labels
  const definition = useMemo(
    () =>
      Array.isArray(written) && written.length
        ? written
        : [
            { name: 'name', type: 'string', label: nameField, required: true },
            { name: 'email', type: 'email', label: emailField, required: true },
            { name: 'message', type: 'text', label: messageField },
          ],
    [written, nameField, emailField, messageField],
  )

  // What the request is about: the person, place or service the section's own fetch names.
  const records = ownRecords(content, block, KEYS)
  const about = SUBJECTS.map((kind) => ({ ...kind, record: records[kind.key] })).find(({ record }) => nameOf(record))
  const name = about ? nameOf(about.record) : ''
  const context = about ? { [about.key]: name, [`${about.key}Id`]: about.record.$name } : undefined
  const subject = about && labels[about.word] ? fill(labels[about.word], { name }) : null

  if (!ready && !points.length && !ways.length && !links.length) return null

  const stacked = params.layout === 'stacked'
  const center = stacked && params.align === 'center'
  const paragraphs = (content.paragraphs || []).slice(0, 3)
  const reasoned = Boolean(content.pretitle || content.title || subject || paragraphs.length || points.length || ways.length || links.length)
  const reason = (
    <Reason
      label={content.pretitle}
      heading={content.title}
      subject={subject}
      paragraphs={paragraphs}
      points={points}
      ways={ways}
      others={others}
      profiles={profiles}
      center={center}
      beside={ready && !stacked}
    />
  )
  const two = String(params.columns) !== '1'
  const card = params.look === 'plain' ? '' : 'fit-panel p-6 sm:p-8'
  // The form, or nothing where the site takes no submissions: each arrangement keeps its box.
  const form = (className) =>
    ready ? <Form definition={definition} block={block} formId={params.formId || 'request'} context={context} labels={labels} columns={two ? 2 : 1} className={`${card} ${className}`} /> : null

  if (!stacked) {
    // With no form beside it, the reason keeps the width of reading, as its heading does.
    if (!ready) return <div className="fit-wrap"><div className="max-w-3xl">{reason}</div></div>
    return (
      <div className="fit-wrap grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        {reason}
        {form('self-start')}
      </div>
    )
  }
  if (center) {
    return (
      <div className="fit-wrap">
        {reason}
        {form('mx-auto mt-12 max-w-3xl')}
      </div>
    )
  }
  return (
    <div className="fit-wrap">
      <div className={two ? 'max-w-3xl' : 'max-w-xl'}>
        {reason}
        {form(reasoned ? 'mt-10' : '')}
      </div>
    </div>
  )
}

// The section's band, on its wrapper (styles.css § Page frame).
RequestForm.className = 'fit-band'
