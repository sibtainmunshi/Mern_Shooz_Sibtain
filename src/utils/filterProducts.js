// Pure helper functions for the shop page. "Pure" means: same input -> same output,
// and they never change the arrays they receive. That makes them easy to test and reuse.

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "title-asc", label: "Alphabetically, A-Z" },
  { value: "title-desc", label: "Alphabetically, Z-A" },
  { value: "price-asc", label: "Price, low to high" },
  { value: "price-desc", label: "Price, high to low" },
  { value: "date-asc", label: "Date, old to new" },
  { value: "date-desc", label: "Date, new to old" },
]

// Every checkbox-style filter group, all start empty (= no filter)
export const emptyFilters = {
  availability: [],
  brands: [],
  colors: [],
  sizes: [],
  materials: [],
  tags: [],
  types: [],
}

// For each filter group: which values does a product have?
// (brand and type are single values, so they are wrapped in an array)
const productValues = {
  availability: (product) => [product.soldOut ? "out" : "in"],
  brands: (product) => [product.brand],
  colors: (product) => product.colors,
  sizes: (product) => product.sizes,
  materials: (product) => product.materials,
  tags: (product) => product.tags,
  types: (product) => [product.type],
}

// Inside one group the choices are OR ("Black OR Blue"),
// between groups they are AND ("Black AND size M").
export function filterProducts(products, { collection, filters, minPrice, maxPrice }) {
  return products.filter((product) => {
    if (collection && !product.collections.includes(collection)) return false
    if (product.price < minPrice || product.price > maxPrice) return false

    return Object.entries(filters).every(([group, selected]) => {
      if (selected.length === 0) return true
      const values = productValues[group](product)
      return selected.some((value) => values.includes(value))
    })
  })
}

export function sortProducts(products, sortBy) {
  // [...products] makes a copy first, because .sort() changes the array it is called on
  const sorted = [...products]

  switch (sortBy) {
    case "title-asc":
      return sorted.sort((a, b) => a.title.localeCompare(b.title))
    case "title-desc":
      return sorted.sort((a, b) => b.title.localeCompare(a.title))
    case "price-asc":
      return sorted.sort((a, b) => a.price - b.price)
    case "price-desc":
      return sorted.sort((a, b) => b.price - a.price)
    case "date-asc":
      return sorted.sort((a, b) => a.createdAt.localeCompare(b.createdAt) || a.id - b.id)
    case "date-desc":
      return sorted.sort((a, b) => b.createdAt.localeCompare(a.createdAt) || b.id - a.id)
    default:
      return sorted.sort((a, b) => a.id - b.id)
  }
}

// Count how often each value appears: { "AirWalk": 1, "LuxeFeet": 2, ... }
// getValues returns an array, so it works for both single values and lists like tags.
export function countValues(products, getValues) {
  return products
    .flatMap(getValues)
    .reduce((counts, value) => {
      counts[value] = (counts[value] || 0) + 1
      return counts
    }, {})
}

export { productValues }
