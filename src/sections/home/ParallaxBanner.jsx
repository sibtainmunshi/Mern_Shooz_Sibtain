import Container from "../../components/common/Container"
import Button from "../../components/common/Button"

// Image lives in public/, so it is referenced by path (no import needed)
const bannerImage = "/images/banners/parallax.webp"

function ParallaxBanner() {
  return (
    <section
      className="relative bg-cover bg-center lg:bg-fixed"
      style={{ backgroundImage: `url(${bannerImage})` }}
    >
      {/* Light layer on small screens only, so black text stays readable over the photo */}
      <div className="absolute inset-0 bg-white/50 lg:hidden"></div>

      <Container className="relative flex min-h-[480px] items-center justify-end py-16 lg:h-[614px]">
        <div className="max-w-[760px] lg:text-right">
          <p className="mb-5 text-sm font-semibold tracking-widest text-black uppercase">
            Comfort meets fashion
          </p>
          <h2 className="text-3xl leading-[1.2] font-bold text-black md:text-5xl lg:text-[56px]">
            Discover shoes that look great and feel even better
          </h2>
          <p className="mt-6 text-base text-dark">
            Our collection features comfortable and stylish footwear designed to keep your feet
            happy all day long.
          </p>
          <Button to="/shop" className="mt-8 lg:mt-9">
            Shop Now
          </Button>
        </div>
      </Container>
    </section>
  )
}

export default ParallaxBanner
