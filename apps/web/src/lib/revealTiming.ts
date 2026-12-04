const STAGGER_STEP_SECONDS = 0.09

export function staggerDelay(index: number) {
  return index * STAGGER_STEP_SECONDS + 's'
}
