// The notice bar's height, one value for the bar itself and for meta.js `height`, so the first
// paint of a page whose opening lies under the header leaves room for the bar as well as the
// header. Two lines on a phone, one from a tablet up (Tailwind's `md`, 48rem): a comparison CSS
// makes without a media query — below 48rem of window the product is large and 3.5rem wins, from
// 48rem it is negative and 2.5rem wins — since a header type's height is one CSS value.
export const BAR_HEIGHT = 'max(2.5rem, min(3.5rem, calc((48rem - 100vw) * 1000)))'
