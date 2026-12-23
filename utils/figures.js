// How large a figure can be set. A section of figures and a record's price are each as large as their
// look asks (`--fit-figure-size`) while the column holds the widest of their words on one line, and
// smaller where it doesn't (styles.css, `.fit-figure-room`): no word is broken inside, and no number
// before its last digit or its sign.

// A letter's width, in ems of a bold heading font.
const widthOf = (letter) => (/[.,:;'’!|]/.test(letter) ? 0.3 : /[1iljft/]/.test(letter) ? 0.46 : /[%MWmw@—]/.test(letter) ? 0.92 : 0.62)

/** The width of the widest word in some texts, in ems: a room's `--fit-figure-word`. */
export const widestWord = (texts) =>
  Math.max(1, ...texts.flatMap((text) => String(text ?? '').split(/\s+/).map((word) => [...word].reduce((width, letter) => width + widthOf(letter), 0))))
