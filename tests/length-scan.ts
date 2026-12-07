// Raw lengths (`6rem`, `80px`, `45vw`, ...) and bare numbers in Tailwind
// arbitrary values (`leading-[1.6]`): visual values that belong in tokens.
// Comments and zero lengths (`0px`) are ignored.
const PATTERN =
  /(?<![\w#.])\d*\.?\d+(?:rem|px|em|vw|vh|ch|vmin|vmax)\b|-\[\d*\.?\d+\]/g
const COMMENTS = /\/\*[\s\S]*?\*\/|(?<!:)\/\/[^\n]*/g

export function findLengthLiterals(text: string): string[] {
  return [...text.replace(COMMENTS, '').matchAll(PATTERN)]
    .map((m) => m[0])
    .filter((hit) => parseFloat(hit.replace(/^-\[/, '')) !== 0)
}
