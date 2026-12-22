import LABELS from './labels.js'
import { labelFields } from '../../utils/words.js'

export default {
  title: 'Header',
  family: 'header',
  area: 'header',
  description:
    'The bar at the top of every page: your name and logo, with a line under your name if you like, your pages — a page with pages under it opens a menu of them — or a menu you write, whose entries can each carry a line about where they lead, a button, your profiles as their icons, a language switch when your site has several languages, search when your site has it, and a light and dark switch when your theme allows one. The menu sits on the right, in the centre or beside your name, either side of your name, or under it. Over an opening section set to lie under it, it is see-through until the page scrolls. For a notice above it, put a Notice first in the header area.',

  // Stays in view as the page scrolls; an author turns it off with `sticky: false`.
  sticky: true,
  // The bar's height before the browser measures it.
  height: 'var(--header-height)',
  // The bar paints itself: see-through over an opening section that lies under it.
  background: 'self',

  content: {
    title: 'Your name, beside the logo [0-1]',
    subtitle: 'A line under your name, such as what you are and where [0-1]',
    images: 'Logo, and its version for a dark place if it has one: right after it, marked {role=dark}, or the two marked {role=logo-light} and {role=logo-dark} [0-1]',
    links: 'A button — the first link — then your profiles, which show as their icons, and any other link, which shows as its words [0-4]',
    lists: 'A menu you write instead of your pages: each entry a link, or a page’s name, which leads to that page, with links under an entry for a menu that opens. The words of entries under an entry are not translated yet, so a site in several languages keeps it one level deep [0-1]',
  },

  data: {
    // A menu written as a block instead (each entry a label, an address and, in a menu that opens, a
    // line under it — `text` — with entries under it in `children`), for the app's menu editor. A list
    // in the section comes first, since its words are offered for translation.
    nav: '@std/nav',
    labels: labelFields(LABELS),
  },

  params: {
    layout: {
      type: 'select',
      label: 'Arrangement',
      options: [
        { value: 'right', label: 'The menu on the right' },
        { value: 'center', label: 'The menu in the centre' },
        { value: 'left', label: 'The menu on the left, beside your name' },
        { value: 'split', label: 'Your name in the middle, the menu either side' },
        { value: 'below', label: 'Your name centred, the menu under it' },
      ],
      default: 'right',
    },
    search: {
      type: 'select',
      label: 'Search',
      options: [
        { value: 'auto', label: 'When your site has search' },
        { value: 'never', label: 'Never' },
      ],
      default: 'auto',
    },
  },

  presets: {
    default: { label: 'Menu on the right', params: { layout: 'right' } },
    center: { label: 'Menu in the centre', params: { layout: 'center' } },
    left: { label: 'Menu beside your name', params: { layout: 'left' } },
    split: { label: 'Name in the middle, menu either side', params: { layout: 'split' } },
    below: { label: 'Name centred, menu below', params: { layout: 'below' } },
  },
}
