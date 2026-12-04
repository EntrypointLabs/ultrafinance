/** Expands `#abc` shorthand and lower-cases; null for anything that is not a 3- or 6-digit hex colour. */
export function normalizeHexColor(value: unknown): string | null {
  let hex = String(value || '').replace('#', '')
  if (hex.length === 3) hex = hex.replace(/./g, '$&$&')
  return /^[0-9a-fA-F]{6}$/.test(hex) ? '#' + hex.toLowerCase() : null
}

export function readableTextColorOn(background: unknown): string {
  const hex = (normalizeHexColor(background) || '#000000').slice(1)
  const red = parseInt(hex.substr(0, 2), 16)
  const green = parseInt(hex.substr(2, 2), 16)
  const blue = parseInt(hex.substr(4, 2), 16)
  const perceivedBrightness = (red * 299 + green * 587 + blue * 114) / 1e3
  return perceivedBrightness > 150 ? '#0b0b0b' : '#ffffff'
}

/** Converts a hex colour to `hsl(...)` with its lightness shifted by `lightnessDelta`, clamped to 4%–97%. */
export function shiftHexLightness(hexColor: string, lightnessDelta: number): string {
  const hex = hexColor.replace('#', '')
  const red = parseInt(hex.substr(0, 2), 16) / 255
  const green = parseInt(hex.substr(2, 2), 16) / 255
  const blue = parseInt(hex.substr(4, 2), 16) / 255
  const max = Math.max(red, green, blue)
  const min = Math.min(red, green, blue)
  const chroma = max - min
  let lightness = (max + min) / 2
  let hue = 0
  let saturation = 0
  if (chroma) {
    saturation = lightness > 0.5 ? chroma / (2 - max - min) : chroma / (max + min)
    hue =
      max === red
        ? (green - blue) / chroma + (green < blue ? 6 : 0)
        : max === green
          ? (blue - red) / chroma + 2
          : (red - green) / chroma + 4
    hue *= 60
  }
  lightness = Math.max(0.04, Math.min(0.97, lightness + lightnessDelta))
  return 'hsl(' + Math.round(hue) + ' ' + Math.round(saturation * 100) + '% ' + Math.round(lightness * 100) + '%)'
}
