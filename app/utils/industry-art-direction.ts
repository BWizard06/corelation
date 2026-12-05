export type IndustryMomentItem = { key: string; title: string; description: string; moments?: string[] }
type Point = { x: number; y: number }
type IndustryArt = { accent: string; path: string; points: Point[] }

// Symbolic paths, without numeric axes or claims about measured performance.
// Coordinates use a 600 × 220 viewbox; matching HTML labels remain translatable text.
export const industryArt: Record<string, IndustryArt> = {
  company: {
    accent: '#e6b09e',
    path: 'M 0 143 C 25 143 34 122 56 122 C 120 122 133 90 216 90 C 281 90 296 90 374 90 C 456 90 466 56 544 56 L 600 56',
    points: [{ x: 56, y: 122 }, { x: 216, y: 90 }, { x: 374, y: 90 }, { x: 544, y: 56 }],
  },
  habitat: {
    accent: '#a9c9ab',
    path: 'M 0 96 C 18 78 34 100 56 100 C 114 100 131 112 216 112 C 276 112 305 78 374 78 C 450 78 476 90 544 90 L 600 90',
    points: [{ x: 56, y: 100 }, { x: 216, y: 112 }, { x: 374, y: 78 }, { x: 544, y: 90 }],
  },
  mobility: {
    accent: '#afd0bc',
    path: 'M 0 126 L 56 126 C 112 126 141 105 216 105 C 289 105 306 86 374 86 C 449 86 478 50 544 50 L 600 50',
    points: [{ x: 56, y: 126 }, { x: 216, y: 105 }, { x: 374, y: 86 }, { x: 544, y: 50 }],
  },
  digitization: {
    accent: '#b2c6dc',
    path: 'M 0 118 L 56 118 C 104 118 158 91 216 91 C 268 91 285 82 374 82 C 434 82 496 82 544 82 L 600 82',
    points: [{ x: 56, y: 118 }, { x: 216, y: 91 }, { x: 374, y: 82 }, { x: 544, y: 82 }],
  },
  energy: {
    accent: '#e4c797',
    path: 'M 0 151 C 26 151 26 133 56 133 C 119 133 132 102 216 102 C 288 102 294 48 374 48 C 438 48 491 48 544 48 L 600 48',
    points: [{ x: 56, y: 133 }, { x: 216, y: 102 }, { x: 374, y: 48 }, { x: 544, y: 48 }],
  },
  finance: {
    accent: '#c9b7d5',
    path: 'M 0 149 L 56 149 C 130 149 149 97 216 97 C 278 97 297 65 374 65 C 443 65 476 65 544 35 L 600 24',
    points: [{ x: 56, y: 149 }, { x: 216, y: 97 }, { x: 374, y: 65 }, { x: 544, y: 35 }],
  },
}
