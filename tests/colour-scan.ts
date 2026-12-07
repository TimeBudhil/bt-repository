// Colour literals: hex (#rgb, #rrggbb, #rrggbbaa) and rgb/hsl/oklch-style functions.
const PATTERN =
  /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{4}|[0-9a-fA-F]{3})\b|\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\(/g

export function findColourLiterals(text: string): string[] {
  return [...text.matchAll(PATTERN)].map((m) => m[0])
}
