import HeroSlider from "../sections/home/HeroSlider"
import CategoryBanners from "../sections/home/CategoryBanners"
import SectionHeading from "../components/common/SectionHeading"
import { products } from "../data/products"

console.log(products.filter((p) => p.tags.includes("new")))

function Home() {
  return (
    <>
      <HeroSlider />
      <CategoryBanners />
      <SectionHeading eyebrow="The latest trends in athletic footwear" title="Sneakers & Kicks" />
    </>
  )
}

export default Home
