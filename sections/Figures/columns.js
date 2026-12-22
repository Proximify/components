// Columns for the number of figures, so a row of three or five never leaves a gap.
const COLS = { 1: '', 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-3', 4: 'sm:grid-cols-2 lg:grid-cols-4', 5: 'sm:grid-cols-3 lg:grid-cols-5', 6: 'sm:grid-cols-3' }

export const colsFor = (count) => COLS[Math.min(count, 6)] || ''
