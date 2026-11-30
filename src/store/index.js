import { configureStore } from "@reduxjs/toolkit"
import cartReducer from "./cartSlice"

const STORAGE_KEY = "shooz-cart"

// Load the saved cart (if any) so it survives a page reload
function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (!saved || !Array.isArray(saved.items)) return undefined
    return { cart: { items: saved.items, couponCode: saved.couponCode || "", note: saved.note || "", isDrawerOpen: false } }
  } catch {
    return undefined
  }
}

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    // later: wishlist, auth ...
  },
  preloadedState: loadCart(),
})

// Save the cart every time the store changes (the drawer open/closed state is not saved)
store.subscribe(() => {
  const { items, couponCode, note } = store.getState().cart
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ items, couponCode, note }))
  } catch {
    // storage full or blocked: the cart still works, it just won't be remembered
  }
})
