import { shiftHexLightness } from '../lib/color'
import { createSeededRandom, hashString } from '../lib/seededRandom'

type Point = [number, number]

const avatarBackgroundColors = [
  '#123b8c',
  '#0e5560',
  '#41204f',
  '#1d4d38',
  '#8c3a1b',
  '#16233f',
  '#6e5712',
  '#7a2441',
  '#2b2f9e',
  '#2f3a2b',
]
const avatarSkinColors = [
  '#dd3b61',
  '#ef6c4d',
  '#f2a53a',
  '#b765d4',
  '#2fb6a5',
  '#5b9dff',
  '#9fd23e',
  '#f1b79c',
  '#a2603f',
  '#cf9150',
]
const avatarEyewearColors = ['#f4c430', '#f6f6f4', '#ff7c2e', '#171717', '#5de6b4', '#ff7fb8']
const avatarHairColors = ['#f2f2f0', '#f2f2f0', '#e6d3b0', '#2a2d33', '#cfe3f0', '#f0c9c9', '#c0392b', '#2f6f4f']
const avatarDarkHairColors = ['#141416', '#141416', '#3b2417', '#a8441c', '#d7d7d7']
const avatarCache: Record<string, string> = {}

/** Deterministic low-poly profile portrait for `seed`, as an SVG data URL. */
export function generateAvatar(seed: string): string {
  if (avatarCache[seed]) return avatarCache[seed]
  const random = createSeededRandom(hashString('av2' + seed))
  const pick = function <T>(options: T[]): T {
    return options[Math.floor(random() * options.length)]
  }
  const jitter = function (center: number, spread: number): number {
    return +(center + (random() - 0.5) * 2 * spread).toFixed(1)
  }
  const backgroundColor = pick(avatarBackgroundColors)
  const skinColor = pick(avatarSkinColors)
  const eyewearColor = pick(avatarEyewearColors)
  const hairColor = pick(avatarHairColors)
  const darkHairColor = pick(avatarDarkHairColors)
  const hairStyle = Math.floor(random() * 8)
  const eyewearStyle = Math.floor(random() * 8)
  const facialHairStyle = Math.floor(random() * 6)
  const mirrored = random() > 0.5
  let shapes = ''
  const addPolygon = function (points: Point[], fill: string) {
    shapes +=
      '<path d="M' +
      points
        .map(function (point) {
          return point[0] + ' ' + point[1]
        })
        .join('L') +
      'Z" fill="' +
      fill +
      '"/>'
  }
  const addFan = function (center: Point, rim: Point[], lightnessShifts: number[], baseColor: string) {
    for (let index = 0; index < rim.length; index++)
      addPolygon(
        [center, rim[index], rim[(index + 1) % rim.length]],
        shiftHexLightness(baseColor, lightnessShifts[index % lightnessShifts.length]),
      )
  }
  const crown: Point = [46, 16]
  const forehead: Point = [jitter(70, 2), jitter(25, 1.5)]
  const brow: Point = [jitter(79, 1.5), jitter(41, 1.5)]
  const noseTip: Point = [jitter(88.5, 2.5), jitter(62, 2.5)]
  const upperLip: Point = [78, jitter(67, 1)]
  const mouth: Point = [77, jitter(74, 1)]
  const chin: Point = [jitter(71, 2), jitter(87, 2)]
  const jaw: Point = [44, jitter(82, 2)]
  const ear: Point = [34, 50]
  const faceCenter: Point = [60, 52]
  addPolygon(
    [
      [34, 58],
      [44, 82],
      [71, 86],
      [74, 100],
      [20, 100],
    ],
    shiftHexLightness(skinColor, -0.24),
  )
  addPolygon(
    [
      [44, 82],
      [71, 86],
      [74, 100],
      [52, 100],
    ],
    shiftHexLightness(skinColor, -0.3),
  )
  addFan(
    faceCenter,
    [ear, crown, forehead, brow, noseTip, upperLip, mouth, chin, jaw],
    [0.04, 0.1, 0.05, -0.02, -0.12, -0.06, -0.16, -0.2, -0.08],
    skinColor,
  )
  addPolygon([brow, noseTip, [73, 56]], shiftHexLightness(skinColor, 0.07))
  const longHairRim: Point[] = [
    [72, 24],
    [50, 8],
    [24, 22],
    [12, 56],
    [6, 100],
    [40, 100],
    [44, 70],
    [40, 48],
    [50, 36],
    [60, 30],
  ]
  const longHairCenter: Point = [36, 52]
  if (hairStyle <= 3) {
    addFan(longHairCenter, longHairRim, [0.04, 0.08, -0.04, -0.1, -0.2, -0.12, -0.02, 0.02, 0.06, 0.1], hairColor)
    addPolygon(
      [
        [24, 22],
        [12, 56],
        [34, 44],
      ],
      shiftHexLightness(hairColor, -0.14),
    )
    if (hairStyle === 3)
      shapes += '<path d="M31 21Q52 5 75 25" fill="none" stroke="#151515" stroke-width="3.2" stroke-linecap="round"/>'
  } else if (hairStyle === 4) {
    addFan(
      [52, 26],
      [
        [34, 40],
        [36, 18],
        [58, 8],
        [76, 20],
        [74, 32],
        [56, 29],
      ],
      [0.05, 0.1, 0.02, -0.06, -0.1, 0],
      hairColor,
    )
    addPolygon(
      [
        [33, 41],
        [33, 31],
        [75, 33],
        [76, 40],
        [56, 38],
      ],
      shiftHexLightness(hairColor, 0.12),
    )
  } else if (hairStyle === 5) {
    addFan(
      [54, 24],
      [
        [34, 38],
        [38, 14],
        [60, 8],
        [78, 20],
        [74, 30],
        [56, 28],
      ],
      [0.05, 0.1, 0.02, -0.06, -0.1, 0],
      hairColor,
    )
    addPolygon(
      [
        [70, 24],
        [97, 35],
        [92, 40],
        [72, 32],
      ],
      shiftHexLightness(hairColor, -0.16),
    )
  } else if (hairStyle === 6) {
    addFan(
      [52, 28],
      [
        [36, 40],
        [34, 16],
        [44, 24],
        [50, 4],
        [58, 22],
        [68, 8],
        [72, 26],
        [58, 32],
      ],
      [0.06, 0.1, -0.02, -0.08, 0.04, -0.04, -0.1, 0],
      darkHairColor,
    )
  } else {
    addPolygon(
      [
        [34, 52],
        [30, 30],
        [40, 14],
        [50, 22],
        [44, 44],
      ],
      shiftHexLightness(skinColor, -0.1),
    )
  }
  const leftLensX = 57
  const leftLensY = 41
  const rightLensX = 79
  const rightLensY = 43
  const lensFill = '#0c0c0f'
  const frameWidth = 3.4
  if (eyewearStyle <= 3) {
    shapes +=
      '<circle cx="' +
      leftLensX +
      '" cy="' +
      leftLensY +
      '" r="10.5" fill="' +
      lensFill +
      '" stroke="' +
      eyewearColor +
      '" stroke-width="' +
      frameWidth +
      '"/><circle cx="' +
      rightLensX +
      '" cy="' +
      rightLensY +
      '" r="8.6" fill="' +
      lensFill +
      '" stroke="' +
      eyewearColor +
      '" stroke-width="' +
      frameWidth +
      '"/>'
    shapes +=
      '<path d="M67 40Q70 38 71 41" fill="none" stroke="' +
      eyewearColor +
      '" stroke-width="2.6" stroke-linecap="round"/><path d="M50 36Q52 33 56 33" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="1.6" stroke-linecap="round"/><path d="M74 40Q75 38 78 38" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="1.4" stroke-linecap="round"/>'
  } else if (eyewearStyle === 4 || eyewearStyle === 5) {
    shapes +=
      '<rect x="46" y="32" width="21" height="16" rx="3" fill="' +
      lensFill +
      '" stroke="' +
      eyewearColor +
      '" stroke-width="' +
      frameWidth +
      '"/><rect x="70" y="34" width="17" height="14" rx="3" fill="' +
      lensFill +
      '" stroke="' +
      eyewearColor +
      '" stroke-width="' +
      frameWidth +
      '"/><path d="M67 38H70" stroke="' +
      eyewearColor +
      '" stroke-width="2.6"/><path d="M50 36L58 36" stroke="#fff" stroke-opacity=".35" stroke-width="1.5" stroke-linecap="round"/>'
  } else if (eyewearStyle === 6) {
    shapes +=
      '<path d="M44 34H89L86 49Q72 53 58 49Q50 47 46 44Z" fill="' +
      lensFill +
      '" stroke="' +
      eyewearColor +
      '" stroke-width="' +
      frameWidth +
      '" stroke-linejoin="round"/><path d="M50 38H64" stroke="#fff" stroke-opacity=".35" stroke-width="1.6" stroke-linecap="round"/>'
  } else {
    shapes +=
      '<circle cx="58" cy="41" r="2.4" fill="#16161a"/><circle cx="79" cy="43" r="2.1" fill="#16161a"/><path d="M52 35Q58 32 64 35M73 37Q79 34 85 38" fill="none" stroke="' +
      shiftHexLightness(skinColor, -0.34) +
      '" stroke-width="2.4" stroke-linecap="round"/>'
  }
  const facialHairColor = pick(avatarDarkHairColors)
  if (facialHairStyle === 0 || facialHairStyle === 1) {
    shapes += '<path d="M63 68Q70 61 78 66Q86 61 93 70Q86 70 78 71Q70 72 63 68Z" fill="' + facialHairColor + '"/>'
  } else if (facialHairStyle === 2) {
    shapes += '<path d="M68 68Q74 64 79 67Q85 64 90 69Q84 70 79 70Q73 71 68 68Z" fill="' + facialHairColor + '"/>'
  } else if (facialHairStyle === 3) {
    shapes += '<path d="M68 68Q74 64 79 67Q85 64 90 69Q84 70 79 70Q73 71 68 68Z" fill="' + facialHairColor + '"/>'
    addPolygon(
      [
        [66, 80],
        [76, 77],
        [75, 88],
        [70, 90],
      ],
      facialHairColor,
    )
  } else if (facialHairStyle === 4) {
    shapes +=
      '<path d="M60 69Q68 59 78 65Q87 58 95 68Q99 72 93 73Q86 69 78 70Q70 71 60 69Z" fill="' + facialHairColor + '"/>'
  } else {
    shapes += '<path d="M71 75L81 74L79 78Z" fill="' + shiftHexLightness(skinColor, -0.28) + '"/>'
  }
  const portrait = mirrored ? '<g transform="translate(100 0) scale(-1 1)">' + shapes + '</g>' : shapes
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' +
    shiftHexLightness(backgroundColor, 0.06) +
    '"/><stop offset="1" stop-color="' +
    shiftHexLightness(backgroundColor, -0.08) +
    '"/></linearGradient><filter id="n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="' +
    (hashString(seed) % 90) +
    '"/><feColorMatrix values="0.6 0.6 0.6 0 -0.3 0.6 0.6 0.6 0 -0.3 0.6 0.6 0.6 0 -0.3 0 0 0 0 1"/></filter></defs><rect width="100" height="100" fill="url(#g)"/>' +
    portrait +
    '<rect width="100" height="100" filter="url(#n)" opacity=".36" style="mix-blend-mode:overlay"/></svg>'
  const escapedSvg = svg
    .replace(/"/g, "'")
    .replace(/%/g, '%25')
    .replace(/#/g, '%23')
    .replace(/</g, '%3C')
    .replace(/>/g, '%3E')
  return (avatarCache[seed] = 'data:image/svg+xml;charset=utf-8,' + escapedSvg)
}
