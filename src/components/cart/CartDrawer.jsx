import { useEffect } from "react"
import { Link } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { FiX, FiShoppingBag } from "react-icons/fi"
import CartLine from "./CartLine"
import FreeShippingBar from "./FreeShippingBar"
import { closeCart, selectCartCount, selectCartItems, selectIsCartOpen, selectSubtotal } from "../../store/cartSlice"

// Panel that slides in from the right when the cart icon is clicked or a product is added
function CartDrawer() {
  const dispatch = useDispatch()
  const isOpen = useSelector(selectIsCartOpen)
  const items = useSelector(selectCartItems)
  const count = useSelector(selectCartCount)
  const subtotal = useSelector(selectSubtotal)

  const close = () => dispatch(closeCart())

  // While open: Escape closes it, and the page behind does not scroll
  useEffect(() => {
    if (!isOpen) return

    const onKeyDown = (event) => {
      if (event.key === "Escape") dispatch(closeCart())
    }
    document.addEventListener("keydown", onKeyDown)
    document.body.style.overflow = "hidden"

    return () => {
      document.removeEventListener("keydown", onKeyDown)
      document.body.style.overflow = ""
    }
  }, [isOpen, dispatch])

  return (
    <>
      <div
        onClick={close}
        className={`fixed inset-0 z-[80] bg-black/40 transition duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      ></div>

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        aria-hidden={!isOpen}
        className={`fixed inset-y-0 right-0 z-[90] flex w-full max-w-[460px] flex-col bg-white transition duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-5">
          <h2 className="text-lg text-black">
            Cart <span className="ml-2 text-dark">{count}</span>
          </h2>
          <button onClick={close} aria-label="Close cart" className="text-2xl">
            <FiX />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <FiShoppingBag className="text-5xl text-muted" />
            <p className="mt-4 text-lg text-black">Your cart is empty</p>
            <Link
              to="/shop"
              onClick={close}
              className="mt-6 bg-primary px-8 py-3 text-sm font-bold tracking-wider text-white uppercase hover:bg-dark"
            >
              Continue shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="px-6 pt-5">
              <FreeShippingBar subtotal={subtotal} />
            </div>

            <div className="flex-1 divide-y divide-gray-100 overflow-y-auto px-6">
              {items.map((item) => (
                <CartLine key={item.key} item={item} compact onNavigate={close} />
              ))}
            </div>

            <div className="border-t border-gray-200 px-6 py-5">
              <div className="flex items-center justify-between text-lg font-bold text-black">
                <span>Total:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <p className="mt-1 text-sm text-muted">Taxes and shipping calculated at checkout</p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <Link
                  to="/cart"
                  onClick={close}
                  className="border border-black py-3 text-center text-sm font-bold tracking-wider text-black uppercase transition hover:bg-black hover:text-white"
                >
                  View cart
                </Link>
                <Link
                  to="/cart"
                  onClick={close}
                  className="bg-primary py-3 text-center text-sm font-bold tracking-wider text-white uppercase transition hover:bg-dark"
                >
                  Check out
                </Link>
              </div>
            </div>
          </>
        )}
      </aside>
    </>
  )
}

export default CartDrawer
