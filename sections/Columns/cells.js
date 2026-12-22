// What a cell or a column sets for the sections in it: no band, and the column's width with no
// gutters (styles.css § Page frame), so any section type sits in a column as it is; and `fit-cell`, for
// what a section draws differently beside others (styles.css § A titled text in a column).
export const CELL = 'fit-cell [--fit-band:0px] [--fit-width:none] [--fit-gutter:0px]'
