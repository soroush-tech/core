import { useEffect, useState } from 'react'

/**
 * A value that goes from 0 to 100 over `duration` milliseconds and starts again, updated on each
 * animation frame (React skips the render when the rounded value has not changed). Call it in the
 * smallest component that shows the value: each new value renders that component again, so the
 * rest of the page stays still.
 */
export function useLoopingValue(duration: number): number {
  const [value, setValue] = useState(0)

  useEffect(() => {
    let start: number | null = null
    let raf: number

    const step = (timestamp: number) => {
      start ??= timestamp
      const elapsed = (timestamp - start) % duration
      setValue(Math.round((elapsed / duration) * 100))
      raf = requestAnimationFrame(step)
    }

    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [duration])

  return value
}
