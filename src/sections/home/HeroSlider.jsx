import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, Pagination, EffectFade } from "swiper/modules"
import "swiper/css"
import "swiper/css/pagination"
import "swiper/css/effect-fade"

import Container from "../../components/common/Container"
import Button from "../../components/common/Button"
import { heroSlides } from "../../data/homeData"

function HeroSlider() {
  return (
    <section>
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        effect="fade"
        loop
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        className="hero-swiper"
      >
        {heroSlides.map((slide) => (
          <SwiperSlide key={slide.id}>
            {({ isActive }) => (
              <div className="relative h-[480px] md:h-[600px] lg:h-[670px]">
                {/* Background image */}
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="absolute inset-0 h-full w-full object-cover"
                />

                {/* Dark overlay */}
                <div className="absolute inset-0 bg-black/30"></div>

                {/* Content */}
                <Container
                  className={`relative flex h-full items-center ${
                    slide.align === "right" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`w-full text-white transition-all duration-1000 lg:px-2 ${
                      slide.align === "right" ? "max-w-[800px]" : "max-w-[1016px]"
                    } ${isActive ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
                  >
                    <p className="mb-5 text-sm font-bold tracking-widest uppercase">
                      {slide.eyebrow}
                    </p>
                    <h2 className="text-4xl leading-[1.2] font-bold capitalize md:text-6xl lg:text-[70px]">
                      {slide.title}
                    </h2>
                    <p className="mt-6 text-lg leading-[1.6] text-white/90 lg:max-w-[65%] lg:text-2xl">
                      {slide.description}
                    </p>
                    <Button to="/shop" className="mt-10 lg:mt-12">
                      Shop Now
                    </Button>
                  </div>
                </Container>
              </div>
            )}
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}

export default HeroSlider
















