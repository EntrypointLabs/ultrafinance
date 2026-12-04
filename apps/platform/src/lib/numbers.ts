/** A round step (1, 2, 2.5, 5 or 10 × 10ⁿ) that splits `range` into roughly five intervals. */
export function niceAxisStep(range: number): number {
  const roughStep = range / 5
  const magnitude = Math.pow(10, Math.floor(Math.log10(roughStep)))
  const normalized = roughStep / magnitude
  const multiplier = normalized < 1.5 ? 1 : normalized < 2.25 ? 2 : normalized < 3.5 ? 2.5 : normalized < 7.5 ? 5 : 10
  return multiplier * magnitude
}
