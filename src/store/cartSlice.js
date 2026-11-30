import { createSlice } from "@reduxjs/toolkit"

export const FREE_SHIPPING_THRESHOLD = 1000

// Coupons shown on the cart page (same codes as the reference site)
export const coupons = {
  DECEMBER: { percent: 20, label: "20% off" },
  LOTITA: { percent: 10, label: "10% off" },
}

// Same product in a different size/color is a separate line in the cart
const lineKey = (id, size, color) => [id, size, color].filter(Boolean).join("-")

const initialState = {
  items: [], // [{ key, id, title, price, image, size, color, quantity }]
  isDrawerOpen: false,
  couponCode: "",
  note: "",
}

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // Redux Toolkit uses Immer, so we can write "mutating" code safely:
    // it produces a new state object behind the scenes.
    addToCart(state, action) {
      const { product, quantity = 1, size = "", color = "" } = action.payload
      const key = lineKey(product.id, size, color)
      const existing = state.items.find((item) => item.key === key)

      if (existing) {
        existing.quantity += quantity
      } else {
        state.items.push({
          key,
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.images[0],
          size,
          color,
          quantity,
        })
      }
    },

    removeFromCart(state, action) {
      state.items = state.items.filter((item) => item.key !== action.payload)
    },

    updateQuantity(state, action) {
      const { key, quantity } = action.payload
      const item = state.items.find((line) => line.key === key)
      if (item) item.quantity = Math.max(1, quantity)
    },

    clearCart(state) {
      state.items = []
      state.couponCode = ""
    },

    openCart(state) {
      state.isDrawerOpen = true
    },

    closeCart(state) {
      state.isDrawerOpen = false
    },

    applyCoupon(state, action) {
      state.couponCode = action.payload
    },

    removeCoupon(state) {
      state.couponCode = ""
    },

    setNote(state, action) {
      state.note = action.payload
    },
  },
})

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  openCart,
  closeCart,
  applyCoupon,
  removeCoupon,
  setNote,
} = cartSlice.actions

// Selectors: small functions that read (and calculate from) the store.
// Components use them with useSelector, so the math lives in one place.
export const selectCartItems = (state) => state.cart.items
export const selectIsCartOpen = (state) => state.cart.isDrawerOpen
export const selectCartCount = (state) => state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
export const selectSubtotal = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
export const selectCoupon = (state) =>
  state.cart.couponCode ? { code: state.cart.couponCode, ...coupons[state.cart.couponCode] } : null
export const selectDiscount = (state) => {
  const coupon = selectCoupon(state)
  return coupon ? (selectSubtotal(state) * coupon.percent) / 100 : 0
}
export const selectTotal = (state) => selectSubtotal(state) - selectDiscount(state)

export default cartSlice.reducer
