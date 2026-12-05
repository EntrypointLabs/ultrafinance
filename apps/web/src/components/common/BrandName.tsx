// BrandMark draws the bare UltraFinance mark in the current text colour.
export function BrandMark() {
  return (
    <span className="mark">
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <use href="#logo" />
      </svg>
    </span>
  )
}

// BrandName draws the mark followed by the UltraFinance name.
export function BrandName() {
  return (
    <>
      <BrandMark />
      UltraFinance
    </>
  )
}
