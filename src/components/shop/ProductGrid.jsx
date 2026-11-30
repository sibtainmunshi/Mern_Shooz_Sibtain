import ProductCard from "../common/ProductCard"

// Full class names are written out so Tailwind can find them (no `lg:grid-cols-${n}`)
const gridColumns = {
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
}

function SkeletonCard() {
  return (
    <div className="animate-pulse">
      <div className="aspect-[330/358] bg-gray-100"></div>
      <div className="mt-4 h-4 w-1/4 bg-gray-100"></div>
      <div className="mt-3 h-5 w-3/4 bg-gray-100"></div>
      <div className="mt-3 h-4 w-1/3 bg-gray-100"></div>
    </div>
  )
}

function ProductGrid({ products, loading, error, columns, onClearFilters }) {
  const gridClass = `grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-[30px] ${gridColumns[columns]}`

  if (loading) {
    return (
      <div className={gridClass}>
        {Array.from({ length: 6 }, (_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="py-20 text-center">
        <p className="text-lg text-black">Could not load products.</p>
        <p className="mt-2 text-muted">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-6 bg-primary px-6 py-3 text-sm font-bold text-white uppercase"
        >
          Try again
        </button>
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="text-lg text-black">No products match these filters.</p>
        <button
          onClick={onClearFilters}
          className="mt-6 bg-primary px-6 py-3 text-sm font-bold text-white uppercase"
        >
          Clear filters
        </button>
      </div>
    )
  }

  return (
    <div className={gridClass}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}

export default ProductGrid
