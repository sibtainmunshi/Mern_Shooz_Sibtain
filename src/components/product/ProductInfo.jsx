import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { FiHeart, FiRepeat, FiTruck, FiFeather, FiLayers, FiLock, FiShield } from "react-icons/fi"
import { FaFacebookF, FaTwitter, FaPinterestP } from "react-icons/fa"
import QuantityInput from "./QuantityInput"
import Accordion from "../common/Accordion"
import { colorSwatches } from "../../data/shopData"
import { paymentIcons } from "../../data/footerData"
import { shippingInfo, careGuide } from "../../data/productPageData"
import useAddToCart from "../../hooks/useAddToCart"

function ProductInfo({ product }) {
  const { title, brand, type, price, oldPrice, soldOut, sizes, colors } = product
  const addToCart = useAddToCart()
  const navigate = useNavigate()

  // Pre-select the first option, like the reference site does
  const [selectedSize, setSelectedSize] = useState(sizes[0] || "")
  const [selectedColor, setSelectedColor] = useState(colors[0] || "")
  const [quantity, setQuantity] = useState(1)

  const chosen = { quantity, size: selectedSize, color: selectedColor }

  function handleAddToCart() {
    addToCart(product, chosen)
  }

  // "Buy it now": add to cart, then go straight to the cart page (useNavigate = change page from code)
  function handleBuyNow() {
    addToCart(product, { ...chosen, openDrawer: false })
    navigate("/cart")
  }

  const optionButton = (isSelected) =>
    `flex h-10 min-w-10 items-center justify-center border px-3 transition ${
      isSelected ? "border-black text-black" : "border-gray-200 text-dark hover:border-black"
    }`

  return (
    <div>
      <h1 className="text-3xl leading-tight font-bold text-black lg:text-[36px]">{title}</h1>

      <p className="mt-3 border-b border-gray-200 pb-5 text-[22px] text-black">
        ${price.toFixed(2)}
        {oldPrice && <span className="ml-3 text-lg text-muted line-through">${oldPrice.toFixed(2)}</span>}
      </p>

      {/* Size */}
      {sizes.length > 0 && (
        <div className="mt-6">
          <p className="mb-3 text-sm text-dark">
            Size : <span className="text-muted">{selectedSize}</span>
          </p>
          <div className="flex flex-wrap gap-3">
            {sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                aria-pressed={selectedSize === size}
                className={optionButton(selectedSize === size)}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Color */}
      {colors.length > 0 && (
        <div className="mt-6">
          <p className="mb-3 text-sm text-dark">
            Color : <span className="text-muted">{selectedColor}</span>
          </p>
          <div className="flex flex-wrap gap-2">
            {colors.map((color) => (
              <button
                key={color}
                onClick={() => setSelectedColor(color)}
                aria-label={color}
                aria-pressed={selectedColor === color}
                className={`h-9 w-9 rounded-full p-[3px] ${selectedColor === color ? "ring-2 ring-black" : ""}`}
              >
                <span
                  className="block h-full w-full rounded-full border border-black/10"
                  style={{ backgroundColor: colorSwatches[color] || "#ddd" }}
                ></span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Quantity + buttons */}
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <QuantityInput value={quantity} onChange={setQuantity} />
        <button
          onClick={handleAddToCart}
          disabled={soldOut}
          className="h-12 flex-1 bg-primary px-6 text-sm font-bold tracking-wider text-white uppercase transition hover:bg-dark disabled:cursor-not-allowed disabled:opacity-50"
        >
          {soldOut ? "Sold out" : "Add to cart"}
        </button>
        <button
          onClick={handleBuyNow}
          disabled={soldOut}
          className="h-12 flex-1 bg-black px-6 text-sm font-bold tracking-wider text-white uppercase transition hover:bg-primary disabled:cursor-not-allowed disabled:opacity-50"
        >
          Buy it now
        </button>
      </div>

      <div className="mt-5 flex gap-6 border-b border-gray-200 pb-6 text-[15px]">
        <button className="flex items-center gap-2 transition hover:text-primary">
          <FiHeart /> Add To Wishlist
        </button>
        <button className="flex items-center gap-2 transition hover:text-primary">
          <FiRepeat /> Compare
        </button>
      </div>

      {/* Meta */}
      <dl className="mt-6 grid grid-cols-[90px_1fr] gap-y-2 text-sm">
        <dt className="text-muted">Vendor:</dt>
        <dd>{brand}</dd>
        <dt className="text-muted">Type:</dt>
        <dd>{type}</dd>
        <dt className="text-muted">Available:</dt>
        <dd className={soldOut ? "text-primary" : ""}>{soldOut ? "Sold out" : "In stock"}</dd>
      </dl>

      <div className="mt-6 border-t border-gray-200">
        <Accordion title="Shipping information" icon={FiTruck}>
          <ul className="list-inside list-disc space-y-1">
            {shippingInfo.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </Accordion>
        <Accordion title="Care Guide" icon={FiFeather}>
          {careGuide}
        </Accordion>
      </div>

      <ul className="mt-6 space-y-2 text-[15px]">
        <li className="flex items-center gap-3"><FiLayers /> 55% Linen, 45% Rayon</li>
        <li className="flex items-center gap-3"><FiLock /> Secure payment</li>
        <li className="flex items-center gap-3"><FiShield /> 2 Year Warranty</li>
      </ul>

      <div className="mt-6 flex gap-6 text-sm text-muted">
        <a href="#" className="flex items-center gap-2 hover:text-primary"><FaFacebookF /> Share</a>
        <a href="#" className="flex items-center gap-2 hover:text-primary"><FaTwitter /> Tweet</a>
        <a href="#" className="flex items-center gap-2 hover:text-primary"><FaPinterestP /> Pin it</a>
      </div>

      {/* Guarantee safe checkout: title sits on the border line */}
      <fieldset className="mt-8 border border-gray-200 px-4 pt-2 pb-5">
        <legend className="mx-auto px-3 text-lg font-medium text-black">Guarantee safe checkout</legend>
        <div className="flex flex-wrap justify-center gap-2 text-4xl text-dark">
          {paymentIcons.map((item) => (
            <item.icon key={item.id} title={item.label} />
          ))}
        </div>
      </fieldset>
    </div>
  )
}

export default ProductInfo
