import { FiTruck, FiHeadphones, FiRefreshCw, FiGift } from "react-icons/fi"

export const SALE_ENDS_AT = "2026-12-31T23:59:59"

export const shippingInfo = [
  "No EU import duties.",
  "Ships within 1-2 business days.",
  "Ships in our fully recyclable and biodegradable signature boxes.",
]

export const careGuide =
  "Regular care: use a slightly damp, soft and lint-free cloth for regular dust removal. Always clean in the direction of the grain."

export const storeFeatures = [
  { id: 1, icon: FiTruck, title: "Free Shipping", text: "From all orders over $100" },
  { id: 2, icon: FiHeadphones, title: "Quality Support", text: "24/7 online feedback" },
  { id: 3, icon: FiRefreshCw, title: "Return & Refund", text: "Return money within 30 days" },
  { id: 4, icon: FiGift, title: "Gift Voucher", text: "20% off when you shop online" },
]

export const faqs = [
  {
    id: 1,
    question: "Is the shipping free?",
    answer: "Yes, shipping is free on every order over $100. Smaller orders have a flat delivery fee shown at checkout.",
  },
  {
    id: 2,
    question: "When will I receive my item?",
    answer: "Orders ship within 1-2 business days. Delivery usually takes 3-7 business days depending on your location.",
  },
  {
    id: 3,
    question: "Can I change or return my item?",
    answer: "You can return or exchange unworn items within 30 days of delivery. Contact our support team to start a return.",
  },
]
