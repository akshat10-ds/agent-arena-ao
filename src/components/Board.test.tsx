import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Board } from './Board'

describe('Board', () => {
  it('renders all three columns', () => {
    render(<Board />)
    expect(screen.getByText('To Do')).toBeInTheDocument()
    expect(screen.getByText('In Progress')).toBeInTheDocument()
    expect(screen.getByText('Done')).toBeInTheDocument()
  })

  it('renders the add task form', () => {
    render(<Board />)
    expect(screen.getByPlaceholderText('Add a new task...')).toBeInTheDocument()
  })
})
