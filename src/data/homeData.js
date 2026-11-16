import hero1 from "../assets/images/hero/hero-1.webp"
import hero2 from "../assets/images/hero/hero-2.webp"
import hero3 from "../assets/images/hero/hero-3.webp"

import catMen from "../assets/images/categories/men.webp"
import catWomen from "../assets/images/categories/women.webp"
import catKid from "../assets/images/categories/kid.webp"

export const heroSlides = [
  {
    id: 1,
    image: hero1,
    eyebrow: "Step Into Style",
    title: "Discover The Latest Trends In Footwear",
    description: "From classic sneakers to trendy boots, our collection has something for everyone.",
    align: "right",
  },
  {
    id: 2,
    image: hero2,
    eyebrow: "Elevate Your Look",
    title: "Find The Perfect Pair Of Shoes To Complete.",
    description: "Explore our wide range of styles, colors, and materials to find the perfect shoes for any occasion.",
    align: "right",
  },
  {
    id: 3,
    image: hero3,
    eyebrow: "Comfort Meets Fashion",
    title: "Discover Shoes That Look Great And Feel Even Better.",
    description: "Our collection features comfortable and stylish footwear designed to keep your feet happy all day long.",
    align: "left",
  },
]

export const categoryBanners = [
  { id: 1, eyebrow: "Trending", title: "Men\nCollections", image: catMen, link: "/shop" },
  { id: 2, eyebrow: "Latest", title: "Women\nCollections", image: catWomen, link: "/shop" },
  { id: 3, eyebrow: "Comfort", title: "Kid\nCollections", image: catKid, link: "/shop" },
]
