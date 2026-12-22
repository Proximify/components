import LABELS from './labels.js'
import { labelFields } from '../../utils/words.js'

export default {
  title: 'Project',
  family: 'detail',
  description:
    'One project in full, from your projects: the kind of work, its name and a line about it, who it was for, your role, when it was done and how long it took, its main picture, the story, the figures it achieved, what was said of it, what was done and with what, and more pictures that open larger. With the way back to the page above, by that page’s name. Its facts in a panel beside the story, or beside its name with the figures in a band; its pictures cropped to fill, or shown whole, the first in a browser window if they are screens of a site or an app. On the page made for each project it shows the one the page is for; anywhere else, the one you choose for the section. A closing section after it asks for the next step. On a project’s own page it comes first, and a call to action follows.',

  data: {
    // The project the section is given.
    project: { schema: '@std/project', single: true },
    labels: labelFields(LABELS),
  },

  params: {
    layout: {
      type: 'select',
      label: 'Arrangement',
      options: [
        { value: 'aside', label: 'The facts and figures in a panel beside the story' },
        { value: 'open', label: 'The facts beside the name, the figures in a band' },
      ],
      default: 'aside',
    },
    pictures: {
      type: 'select',
      label: 'How the pictures are shown',
      options: [
        { value: 'photos', label: 'Cropped to fill: the first wide, the others a wall of mixed sizes' },
        { value: 'whole', label: 'Whole: the first at its own shape, the others in even frames' },
        { value: 'browser', label: 'Whole, the first in a browser window: for screens of a site or an app' },
      ],
      default: 'photos',
    },
  },

  presets: {
    default: { label: 'Facts beside the story, photographs', params: { layout: 'aside', pictures: 'photos' } },
    open: { label: 'Facts beside the name, figures in a band', params: { layout: 'open', pictures: 'whole' } },
    browser: { label: 'Facts beside the name, the first picture in a browser window', params: { layout: 'open', pictures: 'browser' } },
  },
}
