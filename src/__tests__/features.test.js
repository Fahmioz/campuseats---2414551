import { describe, it, expect } from 'vitest'
import { filterByCategory } from '../features.js'

const items = [
  { id: '1', name: 'Nasi Lemak', category: 'Rice' },
  { id: '2', name: 'Teh Tarik', category: 'Drinks' },
  { id: '3', name: 'Nasi Goreng', category: 'Rice' },
]

describe('filterByCategory', () => {
  it('returns only items in one category', () => {
    expect(filterByCategory(items, 'Rice')).toEqual([items[0], items[2]])
  })

  it('returns every item for All', () => {
    expect(filterByCategory(items, 'All')).toEqual(items)
    expect(filterByCategory(items, '')).toEqual(items)
  })

  it('returns an empty list for an unknown category', () => {
    expect(filterByCategory(items, 'Desserts')).toEqual([])
  })

  it('does not mutate the original list', () => {
    const snapshot = [...items]
    filterByCategory(items, 'Rice')
    expect(items).toEqual(snapshot)
  })
})
