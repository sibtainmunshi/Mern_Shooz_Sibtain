import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import Container from "../common/Container"
import ProductCard from "../common/ProductCard"

// A titled row of product cards you can swipe. Used by "You may also like" and "Recently viewed".
function ProductCarousel({ title, products }) {
  if (products.length === 0) return null

  return (
    <section className="py-12 lg:py-16">
      <Container>
        <h2 className="mb-10 text-center text-3xl font-bold text-black">{title}</h2>
        <Swiper
          spaceBetween={30}
          slidesPerView={1.3}
          breakpoints={{ 640: { slidesPerView: 2 }, 768: { slidesPerView: 3 }, 1024: { slidesPerView: 4 } }}
        >
          {products.map((product) => (
            <SwiperSlide key={product.id}>
              <ProductCard product={product} />
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </section>
  )
}

export default ProductCarousel
