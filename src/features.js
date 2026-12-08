// Pure personal-feature logic: filter a menu without mutating the input.
export function filterByCategory(items, category) {
  if (!category || category === 'All') return items
  return items.filter((item) => item.category === category)
}
