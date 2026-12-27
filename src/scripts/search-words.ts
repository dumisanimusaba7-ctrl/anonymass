// Turns what someone typed into the words every result must contain.
// Words that fit nearly everything here ("medical", "hospital", "supplies")
// are dropped when something more specific was typed, so "medical gowns"
// finds the gowns instead of nothing.
const GENERIC = new Set([
  'a', 'an', 'and', 'the', 'of', 'for', 'with', 'in', 'to',
  'medical', 'hospital', 'supplies', 'supply', 'equipment', 'products', 'product',
])

export function searchWords(query: string): string[] {
  const words = query.toLowerCase().split(/[\s,]+/).filter(Boolean)
  const specific = words.filter((w) => !GENERIC.has(w))
  return (specific.length ? specific : words).map((w) => (w.length > 3 && w.endsWith('s') ? w.slice(0, -1) : w))
}
