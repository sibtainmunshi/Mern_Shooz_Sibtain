import { FaCcAmex, FaApplePay, FaCcDinersClub, FaCcDiscover, FaCcJcb, FaCcMastercard, FaCcVisa } from "react-icons/fa"

export const footerColumns = [
  {
    id: 1,
    title: "Information",
    links: [
      { label: "About Us", path: "/about" },
      { label: "Privacy Policy", path: "/privacy-policy" },
      { label: "Returns Policy", path: "/returns-policy" },
      { label: "Shipping Policy", path: "/shipping-policy" },
      { label: "Terms & Conditions", path: "/terms" },
    ],
  },
  {
    id: 2,
    title: "Quick Links",
    links: [
      { label: "My Account", path: "/account" },
      { label: "My Cart", path: "/cart" },
      { label: "Size Chart", path: "/size-chart" },
      { label: "Wishlist", path: "/wishlist" },
      { label: "Gift Card", path: "/gift-card" },
    ],
  },
  {
    id: 3,
    title: "Categories",
    links: [
      { label: "Athletic Footwear", path: "/shop" },
      { label: "Boots for Every Occasion", path: "/shop" },
      { label: "Luxury Leather Shoes", path: "/shop" },
      { label: "Sandals & Slides", path: "/shop" },
      { label: "Sneakerhead's Haven", path: "/shop" },
    ],
  },
  {
    id: 4,
    title: "Support",
    links: [
      { label: "Contact Us", path: "/contact" },
      { label: "Newsletter", path: "/newsletter" },
      { label: "Gift Cards", path: "/gift-card" },
      { label: "Sign In", path: "/login" },
      { label: "My Account", path: "/account" },
    ],
  },
]

export const contactInfo = {
  phone: "+ (08) 9055 0269",
  email: "example@example.com",
  address: "50 Porana Place, West Casuarinas, Western Australia, Australia.",
}

export const paymentIcons = [
  { id: 1, icon: FaCcAmex, label: "American Express" },
  { id: 2, icon: FaApplePay, label: "Apple Pay" },
  { id: 3, icon: FaCcDinersClub, label: "Diners Club" },
  { id: 4, icon: FaCcDiscover, label: "Discover" },
  { id: 5, icon: FaCcJcb, label: "JCB" },
  { id: 6, icon: FaCcMastercard, label: "Mastercard" },
  { id: 7, icon: FaCcVisa, label: "Visa" },
]
