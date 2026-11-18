import { useState } from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"

import Container from "../../components/common/Container"
import SectionHeading from "../../components/common/SectionHeading"
import ProductCard from "../../components/common/ProductCard"
import { products } from "../../data/products"

const tabs = [
  { id: "featured", label: "Featured" },
  { id: "new", label: "New Arrivals" },
  { id: "bestseller", label: "Best Seller" },
]

function TrendingProducts() {
  const [activeTab, setActiveTab] = useState("featured")

  const filteredProducts = products.filter((product) => product.tags.includes(activeTab))

  return (
    <section className="py-16 lg:py-20">
      <Container>
        <SectionHeading eyebrow="The latest trends in athletic footwear" title="Sneakers & Kicks" />

        {/* Tabs */}
        <div className="mt-10 flex justify-center lg:mt-12">
          <div className="inline-flex gap-6 border-b border-gray-200 md:gap-10">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`-mb-px border-b-2 pb-4 text-sm font-medium uppercase transition md:text-[15px] ${
                  activeTab === tab.id
                    ? "border-black text-black"
                    : "border-transparent text-dark/60 hover:text-black"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Products */}
        <div className="mt-10 lg:mt-12">
          {filteredProducts.length === 0 ? (
            <p className="text-center text-muted">No products found.</p>
          ) : (
            <Swiper
              key={activeTab}
              spaceBetween={30}
              slidesPerView={1.3}
              breakpoints={{
                640: { slidesPerView: 2 },
                768: { slidesPerView: 3 },
                1024: { slidesPerView: 4 },
              }}
            >
              {filteredProducts.map((product) => (
                <SwiperSlide key={product.id}>
                  <ProductCard product={product} />
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </div>
      </Container>
    </section>
  )
}

export default TrendingProducts
