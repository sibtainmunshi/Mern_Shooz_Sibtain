import { useDispatch } from "react-redux"
import { toast } from "react-toastify"
import { addToCart, openCart } from "../store/cartSlice"

// One place for "add this product to the cart": updates Redux, shows a toast, opens the drawer.
// Every "Add to cart" button in the app uses this hook.
function useAddToCart() {
  const dispatch = useDispatch()

  return function add(product, { quantity = 1, size, color, openDrawer = true } = {}) {
    if (product.soldOut) {
      toast.error(`${product.title} is sold out`)
      return
    }

    // Products with sizes/colors get the first option when added from a card
    const chosenSize = size ?? product.sizes?.[0] ?? ""
    const chosenColor = color ?? product.colors?.[0] ?? ""

    dispatch(addToCart({ product, quantity, size: chosenSize, color: chosenColor }))
    toast.success(`${product.title} added to cart`)
    if (openDrawer) dispatch(openCart())
  }
}

export default useAddToCart
