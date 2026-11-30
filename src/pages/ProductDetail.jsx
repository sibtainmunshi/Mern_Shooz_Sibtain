import { useEffect, useMemo } from "react"
import { Link, useParams } from "react-router-dom"

import Breadcrumb from "../components/common/Breadcrumb"
import Container from "../components/common/Container"
import ProductGallery from "../components/product/ProductGallery"
import ProductInfo from "../components/product/ProductInfo"
import FrequentlyBought from "../components/product/FrequentlyBought"
import ProductTabs from "../components/product/ProductTabs"
import ProductCarousel from "../components/product/ProductCarousel"
import {
  ImageBanner,
  ModernEdge,
  FeaturesBar,
  FaqSection,
  SaleEvent,
} from "../sections/product/ProductPromos"
import useProducts from "../hooks/useProducts"
import useRecentlyViewed from "../hooks/useRecentlyViewed"

// Products that share at least one collection with `product`, most shared first
function findSimilar(products, product) {
  return products
    .filter((item) => item.id !== product.id)
    .map((item) => ({
      item,
      shared: item.collections.filter((c) => product.collections.includes(c)).length,
    }))
    .filter(({ shared }) => shared > 0)
    .sort((a, b) => b.shared - a.shared || a.item.id - b.item.id)
    .map(({ item }) => item)
}

function ProductDetail() {
  // /product/10 -> id = "10" (URL params are always strings)
  const { id } = useParams()
  const productId = Number(id)

  const { products, loading, error } = useProducts()
  const recentIds = useRecentlyViewed(productId)

  const product = products.find((item) => item.id === productId)
  const similar = useMemo(() => (product ? findSimilar(products, product) : []), [products, product])

  // Opening another product should start at the top of the page
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [productId])

  // Browser tab title
  useEffect(() => {
    if (product) document.title = `${product.title} – Shooz`
    return () => {
      document.title = "Shooz"
    }
  }, [product])

  if (loading) {
    return (
      <Container className="grid animate-pulse gap-10 py-16 lg:grid-cols-2">
        <div className="aspect-[690/650] bg-gray-100"></div>
        <div className="space-y-4">
          <div className="h-10 w-3/4 bg-gray-100"></div>
          <div className="h-6 w-1/4 bg-gray-100"></div>
          <div className="h-12 w-full bg-gray-100"></div>
        </div>
      </Container>
    )
  }

  if (error || !product) {
    return (
      <Container className="py-24 text-center">
        <h1 className="text-3xl font-bold text-black">{error ? "Could not load this product" : "Product not found"}</h1>
        <p className="mt-3 text-muted">{error || "It may have been removed or the link is wrong."}</p>
        <Link to="/shop" className="mt-8 inline-block bg-primary px-8 py-4 text-sm font-bold text-white uppercase">
          Back to shop
        </Link>
      </Container>
    )
  }

  const recentlyViewed = recentIds
    .map((recentId) => products.find((item) => item.id === recentId))
    .filter(Boolean)

  return (
    <>
      <Breadcrumb crumbs={[{ label: "Products", path: "/shop" }, { label: product.title }]} />

      <section className="py-10 lg:py-14">
        <Container className="grid gap-10 lg:grid-cols-[690px_1fr] lg:gap-20">
          {/* key resets each component when the product changes. Siblings need DIFFERENT keys. */}
          <ProductGallery key={`gallery-${product.id}`} images={product.images} title={product.title} />
          <ProductInfo key={`info-${product.id}`} product={product} />
        </Container>
      </section>

      <section className="pb-12">
        <Container>
          <FrequentlyBought key={product.id} items={similar.slice(0, 2)} />
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <ProductTabs key={product.id} product={product} related={similar.slice(2, 4)} />
        </Container>
      </section>

      <ImageBanner
        image="/images/banners/pd-chic.webp"
        eyebrow="Effortless fashion, every day"
        title="Chic Styles For The Modern Woman"
        text="Embrace effortless elegance with our curated collection of chic styles designed for the modern woman. From desk to dinner, our fashion pieces effortlessly transition with you. Unlock exclusive offers and redefine your daily style with ease."
      />
      <ModernEdge />
      <FeaturesBar />
      <ImageBanner
        image="/images/banners/pd-explorers.webp"
        eyebrow="★★★★★ 3000+ Reviews"
        title="For the Explorers."
        text="Weekends are better with friends"
      />
      <FaqSection />
      <SaleEvent />
      <ProductCarousel title="You may also like" products={similar.slice(0, 8)} />
      <ProductCarousel title="Recently viewed" products={recentlyViewed} />
    </>
  )
}

export default ProductDetail
