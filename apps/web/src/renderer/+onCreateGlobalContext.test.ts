import { describe, it, expect, vi } from 'vitest'

vi.mock('../theme/setup', () => ({ setup: vi.fn() }))

import { onCreateGlobalContext } from './+onCreateGlobalContext'
import { setup } from '../theme/setup'

describe('+onCreateGlobalContext', () => {
  it('configures the styling engine before any page renders', () => {
    onCreateGlobalContext()
    expect(setup).toHaveBeenCalledOnce()
  })
})
