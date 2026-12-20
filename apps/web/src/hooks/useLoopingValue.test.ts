import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useLoopingValue } from './useLoopingValue'

describe('useLoopingValue', () => {
  let rafCallbacks: Array<(timestamp: number) => void>
  let cancelMock: ReturnType<typeof vi.fn>

  beforeEach(() => {
    rafCallbacks = []
    cancelMock = vi.fn()
    vi.stubGlobal('requestAnimationFrame', (cb: (timestamp: number) => void) => {
      rafCallbacks.push(cb)
      return rafCallbacks.length - 1
    })
    vi.stubGlobal('cancelAnimationFrame', cancelMock)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  const tick = (timestamp: number) =>
    act(() => {
      rafCallbacks[rafCallbacks.length - 1](timestamp)
    })

  it('starts at 0 and stays there on the first frame', () => {
    const { result } = renderHook(() => useLoopingValue(10000))
    expect(result.current).toBe(0)
    tick(1000)
    expect(result.current).toBe(0)
  })

  it('follows the elapsed time, and starts again after the duration', () => {
    const { result } = renderHook(() => useLoopingValue(10000))
    tick(0)
    tick(5000)
    expect(result.current).toBe(50)
    tick(12500)
    expect(result.current).toBe(25)
  })

  it('asks for the next frame after each step', () => {
    renderHook(() => useLoopingValue(10000))
    const before = rafCallbacks.length
    tick(0)
    expect(rafCallbacks).toHaveLength(before + 1)
  })

  it('cancels its frame when it unmounts', () => {
    const { unmount } = renderHook(() => useLoopingValue(10000))
    unmount()
    expect(cancelMock).toHaveBeenCalledTimes(1)
  })
})
