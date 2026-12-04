export type RandomSource = () => number

/** 32-bit FNV-1a; turns a string into a stable seed. */
export function hashString(text: string): number {
  let hash = 2166136261
  for (let index = 0; index < text.length; index++) {
    hash ^= text.charCodeAt(index)
    hash = Math.imul(hash, 16777619)
  }
  return hash >>> 0
}

export function createSeededRandom(seed: number): RandomSource {
  let state = seed || 1
  return function () {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 4294967296
  }
}

export function createParkMillerRandom(seed: number): RandomSource {
  let state = seed || 1
  return function () {
    state = (state * 16807) % 2147483647
    return (state - 1) / 2147483646
  }
}
