// The room an opening leaves around its words, by the size of its line: it pads its words under the
// header, whose height the runtime gives as `--uw-header-height` where the header lies over it.
// The opening's spacing is its own, not a band on the section's wrapper, since its glow and its
// picture fill the section, padding and all.
export const PAD = {
  display:
    'pb-16 pt-[calc(var(--uw-header-height,0px)+4.5rem)] sm:pb-24 sm:pt-[calc(var(--uw-header-height,0px)+6.5rem)] lg:pb-28 lg:pt-[calc(var(--uw-header-height,0px)+8.5rem)]',
  page: 'pb-14 pt-[calc(var(--uw-header-height,0px)+3.5rem)] sm:pb-20 sm:pt-[calc(var(--uw-header-height,0px)+5rem)]',
}
