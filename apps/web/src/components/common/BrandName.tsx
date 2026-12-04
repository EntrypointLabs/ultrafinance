export function BrandMark() {
  return (
    <span className="mark">
      <svg viewBox="0 0 24 24">
        <use href="#logo" />
      </svg>
    </span>
  )
}

export function BrandName() {
  return (
    <>
      <BrandMark />
      UltraFinance <em>Platform</em>
    </>
  )
}
