import { screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { renderWithTheme } from 'src/test/utils/wrapper'
import { CardRow } from './CardRow'

describe('CardRow', () => {
  it('renders its cards', () => {
    renderWithTheme(
      <CardRow>
        <span>first</span>
        <span>second</span>
      </CardRow>
    )
    expect(screen.getByText('first')).toBeInTheDocument()
    expect(screen.getByText('second')).toBeInTheDocument()
  })

  // jsdom applies media queries at its 1024px-wide window, past md (840px).
  it('sits the cards side by side and lets them wrap from md', () => {
    renderWithTheme(
      <CardRow>
        <span>card</span>
      </CardRow>
    )
    expect(screen.getByText('card').parentElement).toHaveStyle({
      flexDirection: 'row',
      flexWrap: 'wrap',
    })
  })

  it('takes the space below it from mb', () => {
    renderWithTheme(
      <CardRow mb={0}>
        <span>card</span>
      </CardRow>
    )
    expect(screen.getByText('card').parentElement).toHaveStyle({ marginBottom: '0px' })
  })
})
