import { Link } from "react-router-dom"

// Compact horizontal product row: small image on the left, title and price on the right
function ProductListItem({ product }) {
  const { id, title, price, oldPrice, images } = product

  return (
    <Link to={`/product/${id}`} className="group flex items-center gap-4 border-b border-gray-200 py-6">
      <div className="h-20 w-[74px] shrink-0 overflow-hidden bg-card">
        <img
          src={images[0]}
          alt={title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />
      </div>

      <div>
        <h3 className="text-lg font-medium text-black transition group-hover:text-primary lg:text-xl">
          {title}
        </h3>
        <p className="mt-1.5 text-dark">
          ${price.toFixed(2)}
          {oldPrice && <span className="ml-2 text-muted line-through">${oldPrice.toFixed(2)}</span>}
        </p>
      </div>
    </Link>
  )
}

export default ProductListItem
