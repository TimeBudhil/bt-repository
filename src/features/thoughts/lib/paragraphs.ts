/** A `.txt` thought body as paragraphs: blocks separated by blank lines. */
export function toParagraphs(body: string): string[] {
  return body
    .split(/\r?\n\s*\r?\n/)
    .map((p) => p.trim())
    .filter(Boolean)
}
