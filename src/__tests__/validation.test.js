import { describe, it, expect } from 'vitest'
import { validateCheckout } from '../validation.js'

describe('validateCheckout', () => {
  it('accepts a complete, valid order', () => {
    expect(validateCheckout({ name: 'Aisyah', mahallah: 'Aminah', pickupTime: '12:30' })).toEqual({})
  })

  it('reports every missing field', () => {
    const errors = validateCheckout({ name: '', mahallah: '', pickupTime: '' })
    expect(Object.keys(errors)).toEqual(['name', 'mahallah', 'pickupTime'])
  })

  it('rejects a pickup time outside opening hours', () => {
    const errors = validateCheckout({ name: 'Aisyah', mahallah: 'Aminah', pickupTime: '23:15' })
    expect(errors.pickupTime).toMatch(/between/)
  })

  it('accepts the opening-hours boundaries', () => {
    expect(validateCheckout({ name: 'Aisyah', mahallah: 'Aminah', pickupTime: '07:00' })).toEqual({})
    expect(validateCheckout({ name: 'Aisyah', mahallah: 'Aminah', pickupTime: '22:00' })).toEqual({})
  })

  it('rejects names shorter than three non-space characters', () => {
    const errors = validateCheckout({ name: '  A ', mahallah: 'Aminah', pickupTime: '12:30' })
    expect(errors.name).toMatch(/at least 3/)
  })
})
