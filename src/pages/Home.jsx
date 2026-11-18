import HeroSlider from "../sections/home/HeroSlider"
import CategoryBanners from "../sections/home/CategoryBanners"
import TrendingProducts from "../sections/home/TrendingProducts"
import ParallaxBanner from "../sections/home/ParallaxBanner"
import PromoMarquee from "../sections/home/PromoMarquee"
import CollectionTiles from "../sections/home/CollectionTiles"
import StyleGrid from "../sections/home/StyleGrid"
import SaleProducts from "../sections/home/SaleProducts"
import VideoPromo from "../sections/home/VideoPromo"
import StoreStrip from "../sections/home/StoreStrip"
import BrandLogos from "../sections/home/BrandLogos"
import BlogSection from "../sections/home/BlogSection"

function Home() {
  return (
    <>
      <HeroSlider />
      <CategoryBanners />
      <TrendingProducts />
      <ParallaxBanner />
      <PromoMarquee />
      <CollectionTiles />
      <StyleGrid />
      <SaleProducts />
      <VideoPromo />
      <StoreStrip />
      <BrandLogos />
      <BlogSection />
    </>
  )
}

export default Home
