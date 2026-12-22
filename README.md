# @proximify/components

A component library for [Uniweb](https://github.com/uniweb/docs) foundations, with a design of its own:

- **Thirty section types,** ready for a site's authors: openings, cards, plans, questions, forms, a header and a footer, and an article, an event, a project or a person in full.
- **The components they are built from,** for the section types you write yourself.

Everything in it shares one look: large headings in capitals, a soft glow in the theme's colours, a short line of light under each heading. A site's theme gives it its colours and fonts, in light and dark. [Each site can adjust the look](#settings-a-site-can-change), and [your foundation can redraw it](#a-design-of-your-own).

![The same page in two themes: on the left with a dark, glowing opening and headings in capitals, on the right light and plain, with serif headings and square corners](https://raw.githubusercontent.com/Proximify/components/main/preview.jpg)

It's an ordinary library: it isn't part of the Uniweb framework, and the framework doesn't depend on it. [You can publish one of your own](https://github.com/uniweb/docs/blob/main/development/libraries.md#publishing-one) the same way.

## Start

Install it in the foundation, then name each section type you want to offer. In a project that `npx uniweb@latest create my-site` makes, the foundation is `src`:

```bash
npm install @proximify/components -w src        # with pnpm: pnpm --filter src add @proximify/components
npx uniweb add section Hero --library @proximify/components
npx uniweb add section FAQ --library @proximify/components
```

Each one gets two small files in the foundation's `sections/`, which pass the library's on. The first one also adds the library's stylesheet to the foundation's `styles.css`. Check that the file has all five of these lines, in this order:

```css
@import "tailwindcss" source("./");
@import "@uniweb/kit/theme-tokens.css";
@import "@uniweb/kit/prose-tokens.css";   /* long texts: Editorial, Article, a project's story */
@import "@uniweb/kit/looks.css";          /* corners and shadows follow a site's settings */
@import "@proximify/components/styles.css";
```

An author then names the type for a section of a page:

```markdown
---
type: Hero
layout: text
theme: dark
---

### Spring crop

# Tomatoes, sold young

Six weeks from seed, on your bench by May.

[Order now](/order) [How we grow](/about)
```

To offer all thirty:

```bash
for type in Article Articles CallToAction Callout Cards Columns Compare Contact Editorial Event Events FAQ Figures Footer Gallery Header Hero Logos Notice Plans Points Profile Project Projects RequestForm Spotlight Steps Tabs Team Testimonials; do
  npx uniweb add section $type --library @proximify/components
done
```

## Section types

| Type | What it draws | `layout:` |
|---|---|---|
| **Header** | the bar at the top: name, logo, menu, search, languages, a button | `right` `center` `left` `split` `below` |
| **Footer** | columns of links, contact details, profiles, a sign-up form | `columns` `band` `row` |
| **Notice** | a short notice above the header, until a date if you give one | `center` `spread` |
| **Hero** | the opening of a page, with its picture, actions and figures | `over` `beside` `stacked` `grid` `text` |
| **CallToAction** | a line and the action that follows it | `band` `beside` `card` `centered` `over` |
| **Editorial** | long reading, alone or beside its list of headings | `narrow` `wide` `contents` |
| **Spotlight** | one person, place or thing, with its picture | `beside` `stacked` `over` |
| **Callout** | a highlighted note, as a section or inside a text | |
| **Cards** | a set of cards: words, pictures or files | `index` `lanes` `panels` `board` `tiles` `documents` |
| **Points** | what sets you apart, in a few points | `numbered` `grid` `alternating` `index` `plain` |
| **Steps** | things in order, or the milestones of a story | `numbered` `milestones` `timeline` |
| **Figures** | a few numbers and what they count | `row` `grid` `beside` `ledger` `bars` |
| **Plans** | plans or packages, with their prices | `cards` `table` |
| **Compare** | two sides set against each other | `beside` `stacked` |
| **FAQ** | questions and their answers | `accordion` `columns` `list` |
| **Logos** | logos, or credentials with a name and a line | `row` `grid` `moving` |
| **Gallery** | pictures that open larger, before and after included | `grid` `mosaic` `row` `feature` |
| **Contact** | address, phone, email, hours and a map | `alone` `beside` `over` `stacked` |
| **RequestForm** | a form you design, for anything you take requests for | `beside` `stacked` |
| **Columns** | other sections, side by side | |
| **Tabs** | parts of a long page, under tabs | `stacked` `single` |
| **Articles**, **Article** | your news, and one article in full | `lead` `cards` `list` `lines` |
| **Events**, **Event** | what is coming, and one event in full | `cards` `list`; `aside` `open` |
| **Projects**, **Project** | past work, and one project in full | `cards` `tiles` `list`; `aside` `open` |
| **Team**, **Profile** | your people, and one of them in full | `cards` `portraits` `list` `names`; `beside` `centered` |
| **Testimonials** | what people say about you | `grid` `lead` `slider` `beside` |

`npx uniweb docs`, run in the foundation, writes what each type you offer takes and can be set to, in `COMPONENTS.md`.

A form shows only on a site that has somewhere to send it: an address under `services: submit:` in its `site.yml` ([Receiving form submissions](https://github.com/uniweb/docs/blob/main/development/receiving-form-submissions.md)). That goes for RequestForm, and for the sign-up forms of Events and Footer.

## Components

A section type you write can be built from the same components, so it shares the design and follows the same settings. This one draws a few numbers under a heading:

```jsx
// sections/Harvest/index.jsx
import Head from '@proximify/components/components/Head.jsx'
import Figures from '@proximify/components/components/Figures.jsx'
import { Actions } from '@proximify/components/components/Action.jsx'

export default function Harvest({ content }) {
  const { pretitle, title, paragraphs, items, links } = content
  const figures = items.map((item) => ({ figure: item.title, label: item.paragraphs[0] }))

  return (
    <div className="fit-wrap">
      <Head pretitle={pretitle} title={title} lede={paragraphs[0]} />
      <Figures entries={figures} />
      <Actions links={links} className="mt-10" />
    </div>
  )
}

Harvest.className = 'fit-band'
```

`fit-wrap` keeps what it holds within the page's width and margins, and `fit-band` leaves the library's space above and below.

| Component | In `components/` | What it draws |
|---|---|---|
| `Head` | `Head.jsx` | an opening: a label, a heading, a line under it and an introduction |
| `Action`, `Actions` | `Action.jsx` | a link as a button or as the next step, and several in a row |
| `Photo` | `Photo.jsx` | a picture that keeps its place while it loads |
| `Backdrop` | `Backdrop.jsx` | a picture behind words, faded so they can be read |
| `BeforeAfter` | `BeforeAfter.jsx` | two pictures of one thing, with a divider to drag |
| `Collection` | `Collection.jsx` | entries as cards, rows or tiles, or one leading the rest |
| `Figures` | `Figures.jsx` | numbers, and what each one counts |
| `Checklist` | `Checklist.jsx` | points, each with its tick or its icon |
| `Portrait`, `Reach` | `Person.jsx` | someone's photo or initials, and the ways to reach them |
| `Price` | `Price.jsx` | a price, in the page's language and the site's currency |
| `Stars` | `Stars.jsx` | a rating out of five |
| `HoursNow`, `HoursWeek` | `Hours.jsx` | whether a place is open now, and its week |
| `MapFrame` | `MapFrame.jsx` | a map of one place, or a picture instead |
| `Form` | `Form.jsx` | a form from its definition, its sending and its thanks |
| `Markdown` | `Markdown.jsx` | a record's Markdown field |
| `RecordPage` | `Record.jsx` | one record in full: its picture, text and facts |

Each file says what its components take. `utils/` holds what they share, such as reading a section's pictures with their dark versions.

## Records

The last section types in the table draw records of the standard data types. A list shows those its page's query finds, then any entries written in the section. A type for one record shows the one its page is for.

| Records | A list | One of them |
|---|---|---|
| `@std/article` | Articles | Article |
| `@std/event` | Events | Event |
| `@std/project` | Projects | Project |
| `@std/person` | Team | Profile |
| `@std/testimonial` | Testimonials | |

Contact shows what is written in its section, or a `@std/location` record when the section asks for one with a `query:` of its own.

A page of news, with a page for each article:

```text
site/
├── queries.yml
├── records/std/article/first-harvest.md
└── pages/news/
    ├── page.yml                # query: articles
    ├── 1-list.md               # type: Articles
    └── [slug]/1-article.md     # type: Article
```

```yaml
# queries.yml
articles:
  schema: '@std/article'
  sort: date desc
```

```markdown
---
brief:
  title: The first harvest
  excerpt: Six weeks from seed, and worth the wait.
  date: 2026-07-02
---

We picked the first tomatoes on **Tuesday**.
```

[Working with data](https://github.com/uniweb/docs/blob/main/development/working-with-data.md) follows one such site from its query to its pages.

## A picture's dark version

A picture that needs another version in the dark has it right after it, marked `{role=dark}`:

```markdown
![Our glasshouse](./glasshouse.webp)
![Our glasshouse](./glasshouse-dark.webp){role=dark}
```

The dark one shows wherever its section is dark, by the section's own theme or because the page is in dark mode, and it is loaded only there. A logo in the header or the footer takes one the same way.

## Settings a site can change

The library is drawn with the defaults below. To let each of your sites change them, take its settings in the foundation's `main.js`:

```js
import { vars as look, backgrounds } from '@proximify/components'

export const vars = { ...look }

export default { name: 'my-foundation', backgrounds }
```

A site then sets them in its `theme.yml`, and the Uniweb app offers each one to its author. The page on the right, above, has these:

```yaml
colors:
  primary: '#2f6b4f'
  secondary: '#a3b18a'
fonts:
  heading: Georgia, serif
vars:
  headings: none
  glow: '0'
  shape: '0'
```

| Setting | What it changes | Values |
|---|---|---|
| `headings` | headings in capitals, or as written | **`uppercase`** `none` |
| `glow` | how strongly the theme's colours glow | `0` `0.5` **`1`** |
| `shape` | how round the corners are | `0` `0.5` **`1`** `2` |
| `depth` | how strong the shadows are | `0` `0.6` **`1`** `1.5` |
| `space` | how much room sections leave around their content | `0.75` **`1`** `1.33` |
| `type-headings` | the size of the headings | `0.8` **`1`** `1.25` |
| `type-weight` | how heavy the headings are | `-100` **`0`** `100` `200` |
| `type-letters` | the letter spacing of the large headings | `-0.025` **`0`** `0.025` |
| `type-lines` | the space between lines of text | `0.9` **`1`** `1.12` |
| `portraits` | photos of people: as taken, black and white, warmed | **`none`** `grayscale(1)` `sepia(0.35)` |
| `motion` | whether the glow breathes slowly | `0` **`1`** |
| `page-width` | the widest column of content | **`76rem`** |
| `page-gutter` | the margins of the page | **`clamp(1.25rem, 5vw, 3rem)`** |
| `band-space` | the space above and below a section's content | **`clamp(3.5rem, 8vw, 7rem)`** |
| `header-height` | the height of the bar at the top | **`4.5rem`** |

For another default in your foundation, write the setting after the spread: `headings: { ...look.headings, default: 'none' }`.

With `backgrounds`, an author can put the glow behind any section, with `background: glow`, `glow-right` or `glow-floor`.

## A design of your own

What a site shouldn't change is your foundation's to set, in its `styles.css`: the weight and size of the headings, the buttons, the labels, tags and fields.

```css
:root {
  --fit-bar: none;              /* no line of light under a heading */
  --fit-heading-weight: 500;
  --fit-control-case: none;     /* buttons and menu links as written */
  --fit-button-height: 2.75rem;
}
```

The library's own `styles.css` lists all 46 at its top, under *A foundation's own design*, each with its default.

## Changing a type

- **Its name, settings or presets.** Replace the foundation's `sections/<Type>/meta.js` with one of your own. Its `index.jsx` goes on passing the component on.
- **What it draws in a text.** Editorial, FAQ and Article take `parts`: your components, by the kind of element they draw.

  ```jsx
  // sections/Editorial/index.jsx
  import Editorial from '@proximify/components/sections/Editorial/index.jsx'
  import CodeBlock from '#components/CodeBlock.jsx'

  export default function Reading(props) {
    return <Editorial {...props} parts={{ codeBlock: CodeBlock }} />
  }
  ```

- **More than that.** Write the type in your foundation, from [the same components](#components).

## Updates

- **`0.1.x` only repairs.** A page that was right looks the same after it.
- **`0.x.0` may change the look,** or rename or remove something.

It works with React 19, and with your foundation's own `@uniweb/kit` (1.8.9 or later) and `@uniweb/core` (1.6.29 or later).

## License

Apache-2.0. See [LICENSE](./LICENSE).
