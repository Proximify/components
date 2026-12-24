# @proximify/components

Section types and components for [Uniweb](https://github.com/uniweb/docs) foundations to share. Your foundation imports the ones it needs, and only their code and their classes reach your sites.

- **Thirty section types,** most in several arrangements, 90 in all: openings, cards, plans, questions, forms, a header and a footer, and an article, an event, a project or a person in full.
- **The components they are built from,** for the section types you write yourself.

![Twelve samples: an opening with a grid of pictures and one over a picture, a person beside a quote, bars, four portraits, cards as a board and as a list, news, quotes, a timeline, plans and a gallery](https://raw.githubusercontent.com/Proximify/components/main/preview.jpg)

These twelve samples come from four sites on one foundation. Each site has its own colours, fonts and [settings](#settings-for-each-site).

## A library, not a foundation

A **foundation** is what a site is made with. Its section types are the ones the site's authors choose from, it decides how they look, and every visitor loads it. So it offers what its sites need, and no more.

A **library** is what foundations are made with. No site names it and no author sees it: a section type in it reaches authors when a foundation passes it on, and a component reaches a page when a foundation's code uses it. Code that nobody imports stays out of every bundle, so a library can hold far more than any one foundation would want.

This one is meant to. It's where we collect section types and components worth keeping, whether or not a foundation uses them yet. There is no site to start from here, and being in the library is no reason to use something. Look here when your foundation needs a section type or a component, and take it if it fits.

[Libraries](https://github.com/uniweb/docs/blob/main/development/libraries.md) says more about the two, and how to make or publish a library of your own. This one isn't part of the Uniweb framework, and the framework doesn't depend on it.

## Take what you need

Install the library in your foundation, then name each section type you want to offer. In a project that `npx uniweb@latest create my-site` makes, once it's installed, the foundation is `src`:

```bash
npm install @proximify/components -w src        # with pnpm: pnpm --filter src add @proximify/components
npx uniweb add section Hero --library @proximify/components
npx uniweb add section FAQ --library @proximify/components
```

Each `add section` writes two small files in the foundation's `sections/`, which pass the library's type on to your authors. The first one also adds the library's stylesheet to the foundation's `styles.css`. Check that the file has all five of these lines, in this order:

```css
@import "tailwindcss" source("./");
@import "@uniweb/kit/theme-tokens.css";
@import "@uniweb/kit/prose-tokens.css";   /* long texts: Editorial, Article, a project's story */
@import "@uniweb/kit/looks.css";          /* corners and shadows follow a site's settings */
@import "@proximify/components/styles.css";
```

The classes come with the types you take. The stylesheet's own rules come whole, about 2.5 KB compressed. With seven of the types, the library adds about 9 KB to your foundation's CSS.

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

Nearly all come with presets, a type already set for a common use, which the Uniweb app offers by name. `npx uniweb docs`, run in the foundation, writes what each type you offer takes and can be set to, in `COMPONENTS.md`.

A form shows only on a site that has somewhere to send it: an address under `services: submit:` in its `site.yml` ([Receiving form submissions](https://github.com/uniweb/docs/blob/main/development/receiving-form-submissions.md)). That goes for RequestForm, and for the sign-up forms of Events and Footer.

## Components

A section type you write can be built from the same components, so it looks like those you took and follows the same settings. This one draws a few numbers under a heading:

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

## How it looks

The library has no look of its own to keep. With nothing set, its sections are plain: the site's colours and fonts, headings and buttons as written, no glow and no coloured lines. The rest is decided in two places.

### Values for your foundation

What all your sites share goes in the foundation's `styles.css`: the weight and size of the headings, the buttons, the labels, tags and fields.

```css
:root {
  --fit-heading-weight: 500;
  --fit-button-height: 2.75rem;
  --fit-control-font: var(--font-body);   /* buttons and menu links in the text's font */
  --fit-bar: block;                       /* a short line under each heading, in the theme's colours */
}
```

The library's own `styles.css` lists all 46 at its top, under *A foundation's own design*, each with its default.

### Settings for each site

What each site may change for itself is a setting. Take the library's in your foundation's `main.js`:

```js
import { vars as look, backgrounds } from '@proximify/components'

export const vars = { ...look }

export default { name: 'my-foundation', backgrounds }
```

A site then sets them in its `theme.yml`, and the Uniweb app offers each one to its author. The dark site in the picture above has these, with a condensed font for its headings:

```yaml
appearance: dark
colors:
  primary: '#eb9a45'
  secondary: '#d5472e'
vars:
  headings: uppercase
  glow: '1'
  shape: '0.5'
```

| Setting | What it changes | Values |
|---|---|---|
| `headings` | headings as written, or in capitals | **`none`** `uppercase` |
| `glow` | how strongly the theme's colours glow | **`0`** `0.5` `1` |
| `shape` | how round the corners are | `0` `0.5` **`1`** `2` |
| `depth` | how strong the shadows are | `0` `0.6` **`1`** `1.5` |
| `space` | how much room sections leave around their content | `0.75` **`1`** `1.33` |
| `type-headings` | the size of the headings | `0.8` **`1`** `1.25` |
| `type-weight` | how heavy the headings are | `-100` **`0`** `100` `200` |
| `type-letters` | the letter spacing of the large headings | `-0.025` **`0`** `0.025` |
| `type-lines` | the space between lines of text | `0.9` **`1`** `1.12` |
| `portraits` | photos of people: as taken, black and white, warmed | **`none`** `grayscale(1)` `sepia(0.35)` |
| `motion` | whether the glow breathes slowly | **`0`** `1` |
| `page-width` | the widest column of content | **`76rem`** |
| `page-gutter` | the margins of the page | **`clamp(1.25rem, 5vw, 3rem)`** |
| `band-space` | the space above and below a section's content | **`clamp(3.5rem, 8vw, 7rem)`** |
| `header-height` | the height of the bar at the top | **`4.5rem`** |

To start your sites from another value, write the setting after the spread: `headings: { ...look.headings, default: 'uppercase' }`.

With `backgrounds`, an author can put a glow behind any section, with `background: glow`, `glow-right` or `glow-floor`.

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

- **`0.2.x` only repairs.** A page that was right looks the same after it.
- **`0.x.0` may change the look,** or rename or remove something.

`0.2.0` made the defaults plain. A foundation that wants to keep the look of `0.1` starts its sites from `headings: uppercase`, `glow: '1'` and `motion: '1'`, and sets these:

```css
:root {
  --fit-bar: block;
  --fit-edge: block;
  --fit-heading-tracking: 1;
  --fit-heading-leading: 0;
  --fit-control-letters: 0em;
}
```

It works with React 19, and with your foundation's own `@uniweb/kit` (1.8.9 or later) and `@uniweb/core` (1.6.29 or later).

## License

Apache-2.0. See [LICENSE](./LICENSE).
