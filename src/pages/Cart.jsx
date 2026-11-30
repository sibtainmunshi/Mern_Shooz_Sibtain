import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { toast } from "react-toastify"
import { FiShoppingBag } from "react-icons/fi"

import Container from "../components/common/Container"
import CartLine from "../components/cart/CartLine"
import FreeShippingBar from "../components/cart/FreeShippingBar"
import ProductCarousel from "../components/product/ProductCarousel"
import useProducts from "../hooks/useProducts"
import { paymentIcons } from "../data/footerData"
import {
  coupons,
  applyCoupon,
  removeCoupon,
  setNote,
  clearCart,
  selectCartItems,
  selectSubtotal,
  selectCoupon,
  selectDiscount,
  selectTotal,
} from "../store/cartSlice"

function Cart() {
  const dispatch = useDispatch()
  const items = useSelector(selectCartItems)
  const subtotal = useSelector(selectSubtotal)
  const coupon = useSelector(selectCoupon)
  const discount = useSelector(selectDiscount)
  const total = useSelector(selectTotal)
  const note = useSelector((state) => state.cart.note)

  const [couponInput, setCouponInput] = useState("")
  const { products } = useProducts()

  // Suggest products that are not already in the cart
  const cartIds = items.map((item) => item.id)
  const suggestions = products.filter((product) => !cartIds.includes(product.id) && !product.soldOut).slice(0, 8)

  useEffect(() => {
    document.title = "Your Shopping Cart – Shooz"
    return () => {
      document.title = "Shooz"
    }
  }, [])

  function handleApplyCoupon(event) {
    event.preventDefault()
    const code = couponInput.trim().toUpperCase()
    if (!coupons[code]) {
      toast.error("This coupon code is not valid")
      return
    }
    dispatch(applyCoupon(code))
    toast.success(`Coupon ${code} applied: ${coupons[code].label}`)
    setCouponInput("")
  }

  function handleCheckout() {
    toast.success("Order placed! Thank you for shopping with Shooz.")
    dispatch(clearCart())
  }

  if (items.length === 0) {
    return (
      <>
        <Container className="py-24 text-center">
          <FiShoppingBag className="mx-auto text-6xl text-muted" />
          <h1 className="mt-6 text-3xl font-bold text-black">Your cart is empty</h1>
          <p className="mt-3 text-muted">Looks like you have not added anything yet.</p>
          <Link
            to="/shop"
            className="mt-8 inline-block bg-primary px-8 py-4 text-sm font-bold tracking-wider text-white uppercase hover:bg-dark"
          >
            Continue shopping
          </Link>
        </Container>
        <ProductCarousel title="You May Also Like" products={suggestions} />
      </>
    )
  }

  return (
    <>
      <section className="py-10 lg:py-14">
        <Container>
          <h1 className="text-3xl font-bold text-black">Your Cart</h1>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_450px]">
            {/* Lines */}
            <div>
              <div className="hidden justify-between border-b border-gray-200 pb-3 text-sm text-dark md:flex">
                <span>Product</span>
                <span className="flex gap-24 lg:gap-40">
                  <span>Quantity</span>
                  <span>Total</span>
                </span>
              </div>
              <div className="divide-y divide-gray-100">
                {items.map((item) => (
                  <CartLine key={item.key} item={item} />
                ))}
              </div>
              <div className="mt-6 flex flex-wrap justify-between gap-4">
                <Link to="/shop" className="text-sm font-semibold text-black underline underline-offset-4">
                  ← Continue shopping
                </Link>
                <button
                  onClick={() => {
                    dispatch(clearCart())
                    toast.info("Cart cleared")
                  }}
                  className="text-sm text-muted underline underline-offset-4 hover:text-primary"
                >
                  Clear cart
                </button>
              </div>
            </div>

            {/* Summary */}
            <aside className="h-fit bg-light p-6 lg:p-8">
              <FreeShippingBar subtotal={subtotal} />

              <label className="mt-6 block text-sm text-dark">
                Special instructions for seller
                <textarea
                  rows="3"
                  value={note}
                  onChange={(event) => dispatch(setNote(event.target.value))}
                  className="mt-2 w-full border border-gray-200 bg-white p-3 outline-none focus:border-black"
                ></textarea>
              </label>

              <div className="mt-6">
                <h2 className="text-lg font-medium text-black">List Coupon</h2>
                <ul className="mt-2 space-y-1.5 text-sm text-dark">
                  {Object.entries(coupons).map(([code, info]) => (
                    <li key={code}>
                      <strong className="text-black">{code.toLowerCase()}</strong> → {info.label}
                    </li>
                  ))}
                </ul>
              </div>

              <form onSubmit={handleApplyCoupon} className="mt-5 border-t border-gray-200 pt-5">
                <label htmlFor="coupon" className="text-sm text-dark">
                  Coupon
                </label>
                <div className="mt-2 flex gap-3">
                  <input
                    id="coupon"
                    value={couponInput}
                    onChange={(event) => setCouponInput(event.target.value)}
                    className="h-11 min-w-0 flex-1 border border-gray-200 bg-white px-3 outline-none focus:border-black"
                  />
                  <button
                    type="submit"
                    className="bg-primary px-6 text-sm font-bold tracking-wider text-white uppercase hover:bg-dark"
                  >
                    Save
                  </button>
                </div>
              </form>

              <div className="mt-6 space-y-2 border-t border-gray-200 pt-5 text-dark">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                {coupon && (
                  <div className="flex items-center justify-between text-primary">
                    <span>
                      Coupon {coupon.code}{" "}
                      <button onClick={() => dispatch(removeCoupon())} className="ml-1 text-xs underline">
                        remove
                      </button>
                    </span>
                    <span>−${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex items-center justify-between pt-2">
                  <span className="text-black">Total</span>
                  <span className="text-2xl font-bold text-black">${total.toFixed(2)}</span>
                </div>
                <p className="text-sm text-muted">Taxes and shipping calculated at checkout</p>
              </div>

              <button
                onClick={handleCheckout}
                className="mt-5 w-full bg-primary py-3.5 text-sm font-bold tracking-wider text-white uppercase transition hover:bg-dark"
              >
                Check out
              </button>

              <p className="mt-4 text-center text-xs text-muted">We accept</p>
              <div className="mt-2 flex flex-wrap justify-center gap-1.5 text-3xl text-dark">
                {paymentIcons.map((item) => (
                  <item.icon key={item.id} title={item.label} />
                ))}
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <ProductCarousel title="You May Also Like" products={suggestions} />
    </>
  )
}

export default Cart
