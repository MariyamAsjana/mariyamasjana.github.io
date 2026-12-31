/**
 * The outline of Archivo Bold's lowercase "a" at three widths, taken from the font file
 * (SIL Open Font License). All three share one structure, so any width in between is an interpolation.
 */
const commands = 'MQQQQQQQQLQQQQQQLLQQQQQQQQLQQLLQQQQQLQQQZMQQQQLQQQQQQZ'
const masters: [stretch: number, points: number[]][] = [
  [62, [144, -12, 115, -12, 93, -3, 71, 6, 56, 24, 41, 42, 33, 70, 25, 97, 25, 132, 25, 172, 37, 205, 49, 238, 75, 263, 101, 287, 144, 300, 187, 313, 248, 313, 248, 379, 248, 399, 243, 413, 238, 427, 228, 435, 217, 443, 202, 443, 181, 443, 170, 434, 159, 424, 156, 409, 152, 393, 152, 374, 152, 365, 44, 365, 43, 369, 43, 374, 43, 378, 43, 382, 43, 437, 64, 472, 84, 506, 122, 523, 159, 539, 208, 539, 252, 539, 288, 525, 323, 511, 343, 475, 363, 439, 363, 374, 363, 117, 363, 102, 370, 94, 376, 85, 390, 85, 412, 85, 412, 6, 396, -2, 376, -6, 356, -11, 336, -11, 312, -11, 296, -2, 280, 6, 271, 22, 262, 37, 259, 56, 254, 56, 245, 37, 230, 22, 215, 7, 194, -2, 173, -12, 144, -12, 189, 84, 201, 84, 212, 92, 223, 99, 231, 113, 239, 126, 244, 145, 248, 164, 248, 188, 248, 243, 204, 243, 182, 231, 159, 218, 152, 198, 145, 177, 145, 152, 145, 130, 150, 115, 154, 100, 164, 92, 174, 84, 189, 84]],
  [100, [203, -12, 177, -12, 148, -6, 118, 0, 92, 16, 66, 31, 50, 61, 33, 90, 33, 136, 33, 191, 57, 227, 81, 263, 126, 284, 170, 304, 232, 312, 294, 320, 369, 320, 369, 359, 369, 382, 362, 399, 354, 416, 336, 426, 317, 436, 284, 436, 251, 436, 231, 428, 210, 420, 202, 408, 193, 395, 193, 380, 193, 368, 58, 368, 57, 373, 57, 378, 57, 382, 57, 389, 57, 435, 85, 469, 113, 502, 164, 520, 215, 538, 283, 538, 356, 538, 406, 519, 455, 500, 482, 463, 508, 426, 508, 370, 508, 131, 508, 113, 519, 105, 529, 96, 542, 96, 575, 96, 575, 5, 565, 0, 544, -5, 523, -11, 493, -11, 464, -11, 442, -2, 419, 6, 404, 22, 389, 37, 383, 59, 376, 59, 359, 38, 335, 22, 310, 6, 278, -3, 245, -12, 203, -12, 250, 93, 278, 93, 300, 102, 322, 110, 337, 125, 352, 139, 361, 160, 369, 181, 369, 205, 369, 234, 313, 234, 269, 227, 225, 219, 200, 201, 174, 183, 174, 151, 174, 133, 183, 120, 192, 107, 209, 100, 226, 93, 250, 93]],
  [125, [270, -12, 222, -12, 181, -4, 140, 3, 109, 21, 78, 38, 61, 68, 43, 98, 43, 144, 43, 207, 78, 244, 113, 280, 177, 296, 240, 312, 326, 317, 411, 321, 512, 321, 512, 340, 512, 373, 496, 392, 480, 411, 448, 420, 415, 428, 363, 428, 324, 428, 292, 423, 259, 417, 240, 406, 221, 394, 221, 376, 221, 366, 64, 366, 63, 370, 63, 374, 62, 377, 62, 382, 62, 429, 97, 465, 132, 500, 202, 520, 271, 539, 374, 539, 470, 539, 536, 522, 601, 505, 635, 466, 669, 427, 669, 362, 669, 141, 669, 123, 677, 113, 684, 102, 702, 102, 754, 102, 754, 6, 742, 1, 714, -5, 686, -12, 652, -12, 606, -12, 580, -1, 553, 9, 541, 28, 529, 46, 524, 68, 516, 68, 488, 43, 450, 25, 411, 7, 366, -2, 321, -12, 270, -12, 311, 99, 339, 99, 374, 106, 408, 112, 440, 125, 472, 137, 492, 156, 512, 175, 512, 202, 512, 230, 405, 230, 336, 222, 267, 214, 233, 197, 199, 180, 199, 149, 199, 128, 216, 118, 232, 107, 258, 103, 284, 99, 311, 99]],
]

type Point = [number, number]

interface Anchor {
  /** Positions of this dot in the point list. The first dot of a contour is also its last. */
  at: number[]
  /** The curve controls on both sides, which travel with the dot. */
  carries: number[]
}

/** The dots of the outline, worked out once from the commands. */
const anchors: Anchor[] = []
{
  const samePlace = (a: number, b: number) =>
    masters.every(([, points]) => points[a * 2] === points[b * 2] && points[a * 2 + 1] === points[b * 2 + 1])
  const add = (point: number, control?: number) => {
    let anchor = anchors.find(({ at }) => samePlace(at[0], point))
    if (!anchor) anchors.push((anchor = { at: [], carries: [] }))
    anchor.at.push(point)
    if (control !== undefined) anchor.carries.push(control)
  }
  let point = 0
  for (const command of commands) {
    if (command === 'Z') continue
    if (command === 'Q') {
      anchors.find(({ at }) => at.includes(point - 1))!.carries.push(point)
      add(point + 1, point)
      point += 2
    } else {
      add(point)
      point += 1
    }
  }
}

export const anchorCount = anchors.length

/** How far each point has been pulled from its place, as x and y pairs in font units. */
export const noOffsets = () => masters[0][1].map(() => 0)

/** The offsets after moving one dot. */
export function moveAnchor(offsets: number[], index: number, dx: number, dy: number) {
  const next = [...offsets]
  for (const point of [...anchors[index].at, ...anchors[index].carries]) {
    next[point * 2] += dx
    next[point * 2 + 1] += dy
  }
  return next
}

export interface Outline {
  shape: string
  /** Where each dot is. */
  dots: Point[]
  /** Left edge of the letter before any dot was moved. */
  left: number
}

/** Outline at any width between 62 and 125. The y axis is flipped for SVG. */
export function letterOutline(stretch: number, offsets?: number[]): Outline {
  const upper = stretch <= masters[1][0] ? 1 : 2
  const [fromStretch, from] = masters[upper - 1]
  const [toStretch, to] = masters[upper]
  const t = (stretch - fromStretch) / (toStretch - fromStretch)
  const base = from.map((value, i) => (value + (to[i] - value) * t) * (i % 2 ? -1 : 1))
  const values = offsets ? base.map((value, i) => value + offsets[i]) : base

  let cursor = 0
  const next = () => `${values[cursor++].toFixed(1)} ${values[cursor++].toFixed(1)}`
  let shape = ''
  for (const command of commands) {
    shape += command
    if (command !== 'Z') shape += next()
    if (command === 'Q') shape += ` ${next()}`
  }

  return {
    shape,
    dots: anchors.map(({ at: [point] }) => [values[point * 2], values[point * 2 + 1]]),
    left: Math.min(...base.filter((_, i) => i % 2 === 0)),
  }
}

/** Square dots of a given size, as one path. */
export const dotsPath = (dots: Point[], size: number) =>
  dots.map(([x, y]) => `M${(x - size / 2).toFixed(1)} ${(y - size / 2).toFixed(1)}h${size}v${size}h${-size}Z`).join('')

const extent = (values: number[]) => [Math.min(...values), Math.max(...values)]
const [lowest, highest] = extent(masters.flatMap(([, points]) => points.filter((_, i) => i % 2 === 1)))
const [leftmost, rightmost] = extent(masters[2][1].filter((_, i) => i % 2 === 0))

/** Space the letter needs at its widest, so it keeps one height while its width changes. */
export const letterBox = { top: -highest, height: highest - lowest, width: rightmost - leftmost }
