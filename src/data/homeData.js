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

// Images live in public/images/collections/, so they are plain paths
export const collectionTiles = [
  { id: 1, title: "Athletic Footwear", count: 8, image: "/images/collections/athletic.webp", link: "/shop" },
  { id: 2, title: "Luxury Leather Shoes", count: 8, image: "/images/collections/luxury.webp", link: "/shop" },
  { id: 3, title: "Sustainable Footwear", count: 8, image: "/images/collections/sustainable.webp", link: "/shop" },
  { id: 4, title: "Sandals & Slides", count: 8, image: "/images/collections/sandals.webp", link: "/shop" },
]

// "Timeless styles" dark section: 3 cards on the first row, 2 wider cards on the second
export const styleCards = [
  { id: 1, eyebrow: "Comfort meets fashion", title: "Discover shoes that look great", image: "/images/styles/style-1.webp", link: "/shop" },
  { id: 2, eyebrow: "Elevate your look", title: "Find the perfect pair of shoes", image: "/images/styles/style-2.webp", link: "/shop" },
  { id: 3, eyebrow: "Step into style", title: "The latest trends in footwear", image: "/images/styles/style-3.webp", link: "/shop" },
  { id: 4, eyebrow: "Shop by brand", title: "Find your favorite brands and styles", image: "/images/styles/style-4.webp", link: "/shop" },
  { id: 5, eyebrow: "Sale and clearance", title: "Shop our latest deals and discounts", image: "/images/styles/style-5.webp", link: "/shop" },
]

// "Huge discounts" section: each inner array is one column of product ids
export const saleColumns = [
  [5, 6, 7],
  [8, 9, 10],
  [1, 3, 4],
]

export const brandLogos = [1, 11, 2, 3, 5, 6, 7, 8, 9, 10].map((n) => ({
  id: n,
  image: `/images/brands/brand-${n}.webp`,
}))

export const blogPosts = [
  { id: 1, slug: "the-future-of-footwear-a-look-ahead", title: "The Future Of Footwear: A Look Ahead", date: "Oct 28 2024", comments: 0, image: "/images/blog/blog-1.webp" },
  { id: 2, slug: "eco-friendly-footwear-sustainable-style", title: "Eco-Friendly Footwear: Sustainable Style", date: "Oct 28 2024", comments: 0, image: "/images/blog/blog-2.webp" },
  { id: 3, slug: "the-ultimate-guide-to-sneaker-care", title: "The Ultimate Guide to Sneaker Care", date: "Oct 17 2024", comments: 0, image: "/images/blog/blog-3.webp" },
  { id: 4, slug: "how-to-style-your-favorite-sneakers", title: "How to Style Your Favorite Sneakers", date: "Oct 17 2024", comments: 0, image: "/images/blog/blog-4.webp" },
]
