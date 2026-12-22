/** The text in a narrow reading column, centred or on the left (`left`), or in a wide one (`wide`). */
export default function Column({ wide = false, left = false, children }) {
  return (
    <div className="fit-wrap">
      <div className={wide ? 'max-w-5xl' : left ? 'max-w-[44rem]' : 'mx-auto max-w-[44rem]'}>{children}</div>
    </div>
  )
}
