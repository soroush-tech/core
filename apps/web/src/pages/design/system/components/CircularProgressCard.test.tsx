import { screen } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderWithTheme } from 'src/test/utils/wrapper'
import { useLoopingValue } from 'src/hooks/useLoopingValue'
import { CircularProgressCard } from './CircularProgressCard'

// The loop's timing is tested with the hook; here it hands the card a fixed value.
vi.mock('src/hooks/useLoopingValue', () => ({ useLoopingValue: vi.fn(() => 0) }))

describe('CircularProgressCard', () => {
  beforeEach(() => {
    vi.mocked(useLoopingValue).mockReturnValue(0)
  })

  it('renders the card title', () => {
    renderWithTheme(<CircularProgressCard />)
    expect(screen.getByText('CIRCULAR_PROGRESS')).toBeInTheDocument()
  })

  it('renders all easing variant labels', () => {
    renderWithTheme(<CircularProgressCard />)
    // Each easing appears in both indeterminate and determinate rows
    expect(screen.getAllByText('linear')).toHaveLength(2)
    expect(screen.getAllByText('ease')).toHaveLength(2)
    expect(screen.getAllByText('ease-in')).toHaveLength(2)
    expect(screen.getAllByText('ease-out')).toHaveLength(2)
    expect(screen.getAllByText('ease-in-out')).toHaveLength(2)
  })

  it('starts at 0%', () => {
    renderWithTheme(<CircularProgressCard />)
    expect(screen.getByText('0%')).toBeInTheDocument()
  })

  it('loops the value over 10s', () => {
    renderWithTheme(<CircularProgressCard />)
    expect(useLoopingValue).toHaveBeenCalledWith(10000)
  })

  it('shows the value under the determinate ring', () => {
    vi.mocked(useLoopingValue).mockReturnValue(50)
    renderWithTheme(<CircularProgressCard />)
    expect(screen.getByText('50%')).toBeInTheDocument()
  })
})
