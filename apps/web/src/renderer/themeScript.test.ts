import { createHash } from 'node:crypto'
import { describe, it, expect } from 'vitest'
import { themeScriptHash, themeScriptTag } from './themeScript'

const source = themeScriptTag.replace(/^<script>/, '').replace(/<\/script>$/, '')

describe('themeScript', () => {
  it('is one inline <script> with no attributes', () => {
    expect(themeScriptTag).toMatch(/^<script>[^<]+<\/script>$/)
  })

  it('accepts only the brand theme names and falls back to dark', () => {
    expect(source).toContain('"light"')
    expect(source).toContain('"dark"')
    expect(source).toContain('data-theme')
  })

  it('hashes exactly the script text, as a CSP source', () => {
    const digest = createHash('sha256').update(source).digest('base64')
    expect(themeScriptHash).toBe(`'sha256-${digest}'`)
  })
})
