import '@testing-library/jest-dom/vitest'
import { beforeAll, afterEach, afterAll, vi } from 'vitest'
import { server } from 'src/test/mocks/server'
import { installPopover } from '@gild-ui/react/testing'
import { setup } from './theme/setup'

setup()

installPopover()

beforeAll(() => {
  server.listen()
  vi.clearAllMocks()
  vi.resetModules()
})

afterAll(() => {
  server.close()
  vi.resetModules()
  vi.restoreAllMocks()
})

afterEach(() => {
  server.resetHandlers()
})
