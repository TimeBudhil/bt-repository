export const COPIED_MS = 2000

type CopierOptions = {
  address: string
  /** The clipboard write; missing when the browser has no Clipboard API. */
  writeText?: (text: string) => Promise<void>
  /** Selects the address on screen, for when the clipboard rejects. */
  select: () => void
  onCopied: (copied: boolean) => void
}

/** Returns a `copy()` that writes the address, flags Copied for 2s, or selects the address if the write fails. */
export function createCopier({
  address,
  writeText,
  select,
  onCopied,
}: CopierOptions) {
  let timer: ReturnType<typeof setTimeout> | undefined
  return async function copy() {
    try {
      if (!writeText) throw new Error('no clipboard')
      await writeText(address)
    } catch {
      select()
      return
    }
    onCopied(true)
    clearTimeout(timer)
    timer = setTimeout(() => onCopied(false), COPIED_MS)
  }
}
