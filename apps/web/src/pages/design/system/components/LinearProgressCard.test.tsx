import { screen } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderWithTheme } from 'src/test/utils/wrapper'
import { useLoopingValue } from 'src/hooks/useLoopingValue'
import { LinearProgressCard } from './LinearProgressCard'

// The loop's timing is tested with the hook; here it hands the card a fixed value.
vi.mock('src/hooks/useLoopingValue', () => ({ useLoopingValue: vi.fn(() => 0) }))

describe('LinearProgressCard', () => {
  beforeEach(() => {
    vi.mocked(useLoopingValue).mockReturnValue(0)
  })

  it('renders the card title', () => {
    renderWithTheme(<LinearProgressCard />)
    expect(screen.getByText('LINEAR_PROGRESS')).toBeInTheDocument()
  })

  it('renders every demo label with its progressbar', () => {
    renderWithTheme(<LinearProgressCard />)
    expect(screen.getByText('INDETERMINATE')).toBeInTheDocument()
    expect(screen.getByText('QUERY')).toBeInTheDocument()
    expect(screen.getByText('DETERMINATE_0%')).toBeInTheDocument()
    expect(screen.getByText('BUFFER_0/20')).toBeInTheDocument()
    expect(screen.getByText('ROUND_THICK_SPIN')).toBeInTheDocument()
    expect(screen.getAllByRole('progressbar')).toHaveLength(5)
  })

  it('loops the value over 10s', () => {
    renderWithTheme(<LinearProgressCard />)
    expect(useLoopingValue).toHaveBeenCalledWith(10000)
  })

  it('drives the determinate and spinning bars from the value', () => {
    vi.mocked(useLoopingValue).mockReturnValue(50)
    renderWithTheme(<LinearProgressCard />)
    expect(screen.getByText('DETERMINATE_50%')).toBeInTheDocument()
    expect(screen.getByRole('progressbar', { name: 'determinate demo' })).toHaveAttribute(
      'aria-valuenow',
      '50'
    )
    expect(screen.getByRole('progressbar', { name: 'round-thick-spin demo' })).toHaveAttribute(
      'aria-valuenow',
      '50'
    )
  })

  it.each([
    [50, 'BUFFER_50/70'], // buffer stays 20 ahead of the value
    [90, 'BUFFER_90/100'], // buffer clamps to 100 near the end
  ])('shows the buffer for a value of %i', (value, expected) => {
    vi.mocked(useLoopingValue).mockReturnValue(value)
    renderWithTheme(<LinearProgressCard />)
    expect(screen.getByText(expected)).toBeInTheDocument()
  })
})
