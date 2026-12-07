// R1.1-R1.3: throwaway fixture files are written into src, linted with the
// repo's own ESLint config (read fresh per test, so new feature folders are
// picked up with no config edit), then deleted.
import { spawnSync } from 'node:child_process'
import { mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { afterEach, describe, expect, it } from 'vitest'

const root = fileURLToPath(new URL('..', import.meta.url))
const created = new Set<string>()

function write(rel: string, text = 'export const x = 1\n') {
  const file = join(root, rel)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, text)
  created.add(rel)
  return rel
}

// A fresh `eslint` process per call, like `npm run lint`: the config reads
// src/features when it loads, so a folder added by the test is seen.
async function lintMessages(rel: string) {
  const run = spawnSync('npx', ['eslint', '--format', 'json', rel], {
    cwd: root,
    encoding: 'utf8',
  })
  const [result] = JSON.parse(run.stdout) as {
    messages: { ruleId: string | null }[]
  }[]
  return result.messages
}

afterEach(() => {
  for (const rel of created) rmSync(join(root, rel), { force: true })
  created.clear()
  for (const dir of [
    'src/features/lint-fixture-a',
    'src/features/lint-fixture-b',
    'src/features/lint-fixture-new',
  ]) {
    rmSync(join(root, dir), { recursive: true, force: true })
  }
})

const ruleIds = (messages: { ruleId: string | null }[]) =>
  messages.map((m) => m.ruleId)

describe('import boundaries', () => {
  it('fails a cross-feature import (R1.1)', async () => {
    write('src/features/lint-fixture-b/thing.ts')
    const file = write(
      'src/features/lint-fixture-a/user.ts',
      "import { x } from '@/features/lint-fixture-b/thing'\nexport const y = x\n",
    )
    expect(ruleIds(await lintMessages(file))).toContain(
      'import-x/no-restricted-paths',
    )
  })

  it('fails a feature importing the app layer (R1.1)', async () => {
    write('src/app/lint-fixture.ts')
    const file = write(
      'src/features/lint-fixture-a/user.ts',
      "import { x } from '@/app/lint-fixture'\nexport const y = x\n",
    )
    expect(ruleIds(await lintMessages(file))).toContain(
      'import-x/no-restricted-paths',
    )
  })

  it('fails a shared layer importing a feature (R1.1)', async () => {
    write('src/features/lint-fixture-a/thing.ts')
    const file = write(
      'src/lib/lint-fixture.ts',
      "import { x } from '@/features/lint-fixture-a/thing'\nexport const y = x\n",
    )
    expect(ruleIds(await lintMessages(file))).toContain(
      'import-x/no-restricted-paths',
    )
  })

  it('covers a brand-new feature folder with no config change (R1.2)', async () => {
    write('src/features/lint-fixture-a/thing.ts')
    const file = write(
      'src/features/lint-fixture-new/user.ts',
      "import { x } from '@/features/lint-fixture-a/thing'\nexport const y = x\n",
    )
    expect(ruleIds(await lintMessages(file))).toContain(
      'import-x/no-restricted-paths',
    )
  })

  it('passes a feature importing only itself and shared code', async () => {
    write('src/features/lint-fixture-a/thing.ts')
    const file = write(
      'src/features/lint-fixture-a/user.ts',
      "import { x } from '@/features/lint-fixture-a/thing'\nexport const y = x\n",
    )
    expect(await lintMessages(file)).toEqual([])
  })
})

describe('naming', () => {
  it('fails a PascalCase file name (R1.3)', async () => {
    const file = write('src/features/lint-fixture-a/MyThing.ts')
    expect(ruleIds(await lintMessages(file))).toContain(
      'check-file/filename-naming-convention',
    )
  })

  it('fails an index.ts inside a feature (R1.3)', async () => {
    const file = write('src/features/lint-fixture-a/index.ts')
    expect(ruleIds(await lintMessages(file))).toContain('check-file/no-index')
  })
})

describe('cross-folder imports use @/ (R1.3)', () => {
  it('fails a relative import from a parent folder', async () => {
    write('src/features/lint-fixture-a/lib/thing.ts')
    const file = write(
      'src/features/lint-fixture-a/components/user.ts',
      "import { x } from '../lib/thing'\nexport const y = x\n",
    )
    expect(ruleIds(await lintMessages(file))).toContain('no-restricted-imports')
  })

  it('fails a relative import of a file in the parent folder', async () => {
    write('src/features/lint-fixture-a/thing.ts')
    const file = write(
      'src/features/lint-fixture-a/lib/user.ts',
      "import { x } from '../thing'\nexport const y = x\n",
    )
    expect(ruleIds(await lintMessages(file))).toContain('no-restricted-imports')
  })

  it('fails a relative import into a subfolder', async () => {
    write('src/features/lint-fixture-a/lib/thing.ts')
    const file = write(
      'src/features/lint-fixture-a/user.ts',
      "import { x } from './lib/thing'\nexport const y = x\n",
    )
    expect(ruleIds(await lintMessages(file))).toContain('no-restricted-imports')
  })

  it('passes a same-folder relative import and an @/ import', async () => {
    write('src/features/lint-fixture-a/lib/thing.ts')
    const file = write(
      'src/features/lint-fixture-a/lib/user.ts',
      "import { x } from './thing'\nimport { x as z } from '@/features/lint-fixture-a/lib/thing'\nexport const y = [x, z]\n",
    )
    expect(await lintMessages(file)).toEqual([])
  })
})
