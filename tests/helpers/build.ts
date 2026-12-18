import { spawnSync } from 'node:child_process'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import { expect } from 'vitest'

import { root } from '../../scripts/import-from-src.ts'

// Runs a production build and the post-build script into a fresh temp dir and returns its path.
// --bypass-lock: the build must run even while another vite build holds the lock.
export function buildTo(prefix: string): string {
  const outDir = mkdtempSync(join(tmpdir(), prefix))
  const run = spawnSync(
    'npx',
    ['vite', 'build', '--bypass-lock', '--outDir', outDir, '--emptyOutDir'],
    { cwd: root, encoding: 'utf8' },
  )
  expect(run.status, run.stderr + run.stdout).toBe(0)
  const post = spawnSync('node', ['scripts/post-build.ts', outDir], {
    cwd: root,
    encoding: 'utf8',
  })
  expect(post.status, post.stderr + post.stdout).toBe(0)
  return outDir
}

// Width and height from a PNG's IHDR chunk (big-endian u32 at bytes 16 and 20).
export function pngSize(png: Buffer): { width: number; height: number } {
  return { width: png.readUInt32BE(16), height: png.readUInt32BE(20) }
}
