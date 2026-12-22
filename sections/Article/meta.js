import LABELS from './labels.js'
import { labelFields } from '../../utils/words.js'

export default {
  title: 'Article',
  family: 'article',
  description:
    'One article in full, from your articles: its title, the label it is filed under, its date and author, its picture and its text as written, with the way back to the page above, by that page’s name. On the page made for each article it shows the one the page is for; anywhere else, the one you choose for the section. A note under it, said of every article it shows, such as that it is general information only. On an article’s own page it comes first, and more articles to read follow.',

  content: {
    paragraphs: 'A note under the article, said of every article it shows [0-1]',
  },

  data: {
    // The article the section is given, whole, so its text comes with it.
    article: { schema: '@std/article', single: true, whole: true },
    labels: labelFields(LABELS),
  },
}
