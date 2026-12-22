import { P } from '@uniweb/kit'
import { Actions } from '../../components/Action.jsx'
import BackLink from '../../components/BackLink.jsx'
import Glyph from '../../components/Glyph.jsx'
import Markdown from '../../components/Markdown.jsx'
import Monogram from '../../components/Monogram.jsx'
import { Portrait, Reach } from '../../components/Person.jsx'
import { STICKY } from '../../components/Record.jsx'
import Words from '../../components/Words.jsx'
import { plain } from '../../components/Say.jsx'
import { fold, personOf } from '../../components/records.js'
import { wayBack } from '../../utils/anchors.js'
import StructuredRecords from '../../components/StructuredRecords.jsx'

// Where they work, as their record writes it (`location`), drawn as text.
function Where({ where, className = '' }) {
  if (!where) return null
  return (
    <p className={`fit-copy flex items-center gap-2 ${className}`}>
      <Glyph name="pin" size={18} className="shrink-0 text-link" />
      <span>{where}</span>
    </p>
  )
}

/**
 * One person in full: the `@std/person` record its key is given (components/records.js
 * `personOf`) — on the page made for each person, the one its address names; anywhere else, the
 * one the section's own fetch names. Their portrait, or their initials until they have one; their
 * name as the page's heading, their team over it and their role under it; a line about them and
 * their story (Markdown); where they work, as their record says it; and how to reach them. A
 * record's fields are plain text, drawn as text. With no person, it draws nothing.
 *
 * The way back leads to the page above, by its name (utils/anchors.js `wayBack`). The section's own
 * content: up to two buttons in the opening, such as booking a session, and a line said of
 * everyone, under their story. The portrait beside their story, or round above their name.
 */
function ProfileSection({ content, params, block }) {
  const person = personOf(content.data?.person)

  // No person: while they are on their way, room for them; otherwise nothing.
  if (!content.data?.person || !person.name) return block?.dataLoading ? <div className="min-h-[30rem]" /> : null

  const back = wayBack(block)
  const actions = (content.links || []).filter((link) => link?.href && link.label).slice(0, 2)
  const line = content.paragraphs?.[0]
  // Their team, unless it is the place where they work, which the opening says already.
  const department = fold(person.department) === fold(person.location) ? '' : person.department
  const centered = params.layout === 'centered'

  const opening = (
    <Words look="person" label={plain(department)} heading={plain(person.name)} subtitle={plain(person.role)} lede={plain(person.lead)} center={centered}>
      <Where where={person.location} className={`mt-6 ${centered ? 'justify-center' : ''}`} />
      <Reach ways={person.ways} row center={centered} className={`mt-5 ${centered ? '[&_ul]:justify-center' : ''}`} />
      <Actions links={actions} className={`mt-8 ${centered ? 'justify-center' : ''}`} />
    </Words>
  )
  const story = person.bio || line ? (
    <div className="border-t border-border pt-10">
      {person.bio ? <Markdown text={person.bio} className="fit-copy max-w-2xl space-y-4" /> : null}
      {line ? <P text={line} className={`fit-small max-w-2xl ${person.bio ? 'mt-8' : ''}`} /> : null}
    </div>
  ) : null

  if (centered) {
    return (
      <article className="fit-wrap">
        <BackLink to={back} />
        <header className={`mx-auto max-w-3xl text-center [&_.fit-bar]:mx-auto ${back ? 'mt-6' : ''}`}>
          <Monogram name={person.name} photo={person.photo} size="xl" eager className="mx-auto mb-8" />
          {opening}
        </header>
        {story ? <div className="mx-auto mt-12 max-w-2xl">{story}</div> : null}
      </article>
    )
  }

  // The portrait beside their story, sticking while a visitor reads it. It is the grid's own item,
  // so it has the story's height to stick in.
  return (
    <article className="fit-wrap">
      <BackLink to={back} />
      <div className={`grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 ${back ? 'mt-6' : ''}`}>
        <Portrait person={{ plainName: person.name, photo: person.photo }} shape="portrait" eager className={`w-full max-w-sm sm:max-w-md lg:max-w-none ${STICKY}`} />
        <div className="min-w-0">
          {opening}
          {story ? <div className="mt-10">{story}</div> : null}
        </div>
      </div>
    </article>
  )
}

// The section, and its person stated in schema.org's words (components/StructuredRecords.jsx).
export default function Profile(props) {
  return (
    <>
      <ProfileSection {...props} />
      <StructuredRecords block={props.block} type="@std/person" records={props.content?.data?.person} />
    </>
  )
}

// The section's band, on its wrapper (styles.css § Page frame).
Profile.className = 'fit-band-tight'
