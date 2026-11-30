import { useMemo, useRef, useState } from "react"
import { useSearchParams } from "react-router-dom"
import { FiX } from "react-icons/fi"

import PageBanner from "../components/common/PageBanner"
import Container from "../components/common/Container"
import ShopCollections from "../sections/shop/ShopCollections"
import FilterSidebar from "../components/shop/FilterSidebar"
import ShopToolbar from "../components/shop/ShopToolbar"
import ProductGrid from "../components/shop/ProductGrid"
import Pagination from "../components/shop/Pagination"
import useProducts from "../hooks/useProducts"
import { PRODUCTS_PER_PAGE } from "../data/shopData"
import { emptyFilters, filterProducts, sortProducts } from "../utils/filterProducts"

// Add the value if it is missing, remove it if it is there
const toggleInList = (list, value) =>
  list.includes(value) ? list.filter((item) => item !== value) : [...list, value]

function Shop() {
  const { products, loading, error } = useProducts()
  const productsTopRef = useRef(null) // where to scroll to when the page number changes

  // Collection and page live in the URL (/shop?collection=sandals-slides&page=2),
  // so links from other pages and the browser back button work
  const [searchParams, setSearchParams] = useSearchParams()
  const collection = searchParams.get("collection") || ""
  const requestedPage = Number(searchParams.get("page")) || 1

  const [filters, setFilters] = useState(emptyFilters)
  const [priceRange, setPriceRange] = useState(null) // null = the full range
  const [sortBy, setSortBy] = useState("title-asc")
  const [columns, setColumns] = useState(3)
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  const maxPrice = useMemo(
    () => Math.ceil(Math.max(0, ...products.map((product) => product.price))),
    [products],
  )
  const [minSelected, maxSelected] = priceRange ?? [0, maxPrice]

  // Derived data: recalculated only when one of its inputs changes
  const visibleProducts = useMemo(() => {
    const filtered = filterProducts(products, {
      collection,
      filters,
      minPrice: minSelected,
      maxPrice: maxSelected,
    })
    return sortProducts(filtered, sortBy)
  }, [products, collection, filters, minSelected, maxSelected, sortBy])

  // Pagination: cut the visible list into pages of 12
  const totalPages = Math.max(1, Math.ceil(visibleProducts.length / PRODUCTS_PER_PAGE))
  const currentPage = Math.min(requestedPage, totalPages)
  const pageProducts = visibleProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE,
  )

  const hasActiveFilters =
    Boolean(collection) ||
    priceRange !== null ||
    Object.values(filters).some((selected) => selected.length > 0)

  // Any filter change should start again from page 1
  function resetPage() {
    setSearchParams((params) => {
      params.delete("page")
      return params
    })
  }

  function toggleFilter(group, value) {
    setFilters((prev) => ({ ...prev, [group]: toggleInList(prev[group], value) }))
    resetPage()
  }

  function handlePriceChange(range) {
    setPriceRange(range)
    resetPage()
  }

  function handleCollectionChange(slug) {
    setSearchParams(slug ? { collection: slug } : {})
  }

  function handlePageChange(page) {
    setSearchParams((params) => {
      params.set("page", page)
      return params
    })
    // Scroll back up to the top of the product list
    window.scrollTo({ top: productsTopRef.current.offsetTop - 140, behavior: "smooth" })
  }

  function clearAllFilters() {
    setSearchParams({})
    setFilters(emptyFilters)
    setPriceRange(null)
  }

  const sidebar = (
    <FilterSidebar
      products={products}
      collection={collection}
      onCollectionChange={handleCollectionChange}
      filters={filters}
      onToggle={toggleFilter}
      price={[minSelected, maxSelected]}
      maxPrice={maxPrice}
      onPriceChange={handlePriceChange}
      onClearAll={clearAllFilters}
      hasActiveFilters={hasActiveFilters}
    />
  )

  return (
    <>
      <PageBanner
        title="Products"
        image="/images/banners/shop-banner.webp"
        crumbs={[{ label: "Products" }]}
      />
      <ShopCollections products={products} activeCollection={collection} />

      <section className="py-12 lg:py-16">
        <Container className="lg:grid lg:grid-cols-[330px_1fr] lg:gap-16">
          {/* Desktop sidebar */}
          <aside className="hidden lg:block">{sidebar}</aside>

          {/* Mobile drawer: dark overlay + panel sliding in from the left */}
          <div
            onClick={() => setIsFilterOpen(false)}
            className={`fixed inset-0 z-[60] bg-black/40 transition lg:hidden ${
              isFilterOpen ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          ></div>
          <aside
            className={`fixed inset-y-0 left-0 z-[70] w-[85%] max-w-sm overflow-y-auto bg-white p-6 transition duration-300 lg:hidden ${
              isFilterOpen ? "translate-x-0" : "-translate-x-full"
            }`}
          >
            <button
              onClick={() => setIsFilterOpen(false)}
              aria-label="Close filters"
              className="absolute top-6 right-6 text-2xl"
            >
              <FiX />
            </button>
            {sidebar}
          </aside>

          <div ref={productsTopRef}>
            <ShopToolbar
              columns={columns}
              onColumnsChange={setColumns}
              sortBy={sortBy}
              onSortChange={setSortBy}
              count={visibleProducts.length}
              onOpenFilters={() => setIsFilterOpen(true)}
            />
            <ProductGrid
              products={pageProducts}
              loading={loading}
              error={error}
              columns={columns}
              onClearFilters={clearAllFilters}
            />
            {!loading && !error && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            )}
          </div>
        </Container>
      </section>
    </>
  )
}

export default Shop
