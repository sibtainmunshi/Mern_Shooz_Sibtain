import { Link } from "react-router-dom"
import { useDispatch } from "react-redux"
import { toast } from "react-toastify"
import QuantityInput from "../product/QuantityInput"
import { removeFromCart, updateQuantity } from "../../store/cartSlice"

// One product line in the cart. `compact` is the small version used in the drawer.
function CartLine({ item, compact = false, onNavigate }) {
  const dispatch = useDispatch()
  const options = [item.size, item.color].filter(Boolean).join(" / ")

  function handleRemove() {
    dispatch(removeFromCart(item.key))
    toast.info(`${item.title} removed from cart`)
  }

  return (
    <div className={`flex gap-4 ${compact ? "py-4" : "items-center py-6"}`}>
      <Link to={`/product/${item.id}`} onClick={onNavigate} className="shrink-0 bg-card">
        <img
          src={item.image}
          alt={item.title}
          className={`object-cover ${compact ? "h-20 w-20" : "h-24 w-24 lg:h-[110px] lg:w-[100px]"}`}
        />
      </Link>

      <div className="flex flex-1 flex-wrap items-center justify-between gap-3">
        <div>
          <Link
            to={`/product/${item.id}`}
            onClick={onNavigate}
            className="font-medium text-black transition hover:text-primary"
          >
            {item.title}
          </Link>
          {options && <p className="mt-0.5 text-sm text-muted">{options}</p>}
          <p className="mt-1 text-sm text-dark">
            ${item.price.toFixed(2)}
            {compact && ` × ${item.quantity}`}
          </p>
          {!compact && (
            <button onClick={handleRemove} className="mt-1 text-sm text-muted underline hover:text-primary">
              Remove
            </button>
          )}
        </div>

        <div className={`flex items-center ${compact ? "w-full justify-between" : "gap-8 lg:gap-24"}`}>
          <QuantityInput
            value={item.quantity}
            onChange={(quantity) => dispatch(updateQuantity({ key: item.key, quantity }))}
          />
          {compact ? (
            <button onClick={handleRemove} className="text-sm text-muted underline hover:text-primary">
              Remove
            </button>
          ) : (
            <p className="w-20 text-right font-medium text-black">${(item.price * item.quantity).toFixed(2)}</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default CartLine
