/**
 * The liquid-glass settings (D6, D25): the glass lab's "closest so far" values with D18's
 * tuning (blur 4, body 1, tint 0.2). Lengths are CSS pixels. See VISUAL-IDENTITY § Liquid glass.
 */
export const GLASS = {
  /** Width of the edge band that bends the backdrop. */
  bezel: 22,
  /** Peak displacement inside the bezel. */
  refraction: 64,
  /** Refractive index for Snell's law. */
  ior: 1.15,
  blur: 4,
  saturate: 0.5,
  brightness: 1,
  /** White tint strength over the glass. */
  tint: 0.2,
  /** Superellipse exponent for the corners (2 is a circular arc). */
  smoothing: 2.75,
  /** Rim highlight strength, width and falloff exponent (top and bottom edges only). */
  specular: 0.45,
  rimWidth: 0.25,
  spread: 16,
  /** Share of the blurred, boosted backdrop mixed in as the glass's own colour. */
  body: 1,
  bodyBlur: 22,
  bodySat: 2.3,
  bodyLift: 0.87,
  /** Faint top-to-bottom shading and light gathered in the bezel. */
  depth: 0.1,
  /** Corner radius for the mobile sheet; pills use half their height. */
  sheetRadius: 28,
} as const

export type GlassSettings = typeof GLASS
