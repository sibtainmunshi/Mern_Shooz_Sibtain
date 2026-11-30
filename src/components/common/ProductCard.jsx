import { Link } from "react-router-dom"
import { FiEye, FiHeart, FiShoppingCart, FiRepeat } from "react-icons/fi"
import useAddToCart from "../../hooks/useAddToCart"

function ProductCard({ product }) {
  const { id, title, brand, price, oldPrice, images, soldOut } = product
  const addToCart = useAddToCart()

  // floor, not round: 21.875% must show as 21%, never overstate a discount
  const discount = oldPrice ? Math.floor(((oldPrice - price) / oldPrice) * 100) : 0

  return (
    <div className="group">
      {/* ===== Image box ===== */}
      <div className="relative aspect-[330/358] overflow-hidden bg-card">
        <Link to={`/product/${id}`}>
          <img
            src={images[0]}
            alt={title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:opacity-0"
          />
          {images[1] && (
            <img
              src={images[1]}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition duration-500 group-hover:opacity-100"
            />
          )}
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {discount > 0 && (
            <span className="bg-primary px-2 py-1 text-xs font-semibold text-white">-{discount}%</span>
          )}
          {soldOut && (
            <span className="bg-dark px-2 py-1 text-xs font-semibold text-white uppercase">Sold out</span>
          )}
        </div>

        {/* Hover action bar */}
        <div className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-between bg-white px-4 py-3 transition duration-300 group-hover:translate-y-0">
          <button
            onClick={() => addToCart(product)}
            disabled={soldOut}
            className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase transition hover:text-primary disabled:cursor-not-allowed disabled:opacity-50"
          >
            <FiShoppingCart />
            {soldOut ? "Sold out" : "Add to cart"}
          </button>

          <div className="flex gap-3">
            <button aria-label="Quick view" className="transition hover:text-primary"><FiEye /></button>
            <button aria-label="Add to wishlist" className="transition hover:text-primary"><FiHeart /></button>
            <button aria-label="Compare" className="transition hover:text-primary"><FiRepeat /></button>
          </div>
        </div>
      </div>

      {/* ===== Info ===== */}
      <div className="mt-4">
        <p className="text-dark">
          ${price.toFixed(2)}
          {oldPrice && <span className="ml-2 text-muted line-through">${oldPrice.toFixed(2)}</span>}
        </p>

        <Link to={`/product/${id}`}>
          <h3 className="mt-1.5 text-lg font-medium text-black transition hover:text-primary">{title}</h3>
        </Link>

        <p className="mt-1 text-muted">{brand}</p>
      </div>
    </div>
  )
}

export default ProductCard
