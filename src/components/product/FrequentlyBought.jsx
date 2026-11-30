import { useState } from "react"
import { Link } from "react-router-dom"
import { FiPlus } from "react-icons/fi"
import useAddToCart from "../../hooks/useAddToCart"

// "Frequently Bought Together": tick the items you want, the total updates live,
// and "Add selected items" puts every ticked product in the cart
function FrequentlyBought({ items }) {
  const addToCart = useAddToCart()

  // Start with every in-stock item ticked
  const [selectedIds, setSelectedIds] = useState(() =>
    items.filter((item) => !item.soldOut).map((item) => item.id),
  )

  function addSelected() {
    const chosen = items.filter((item) => selectedIds.includes(item.id))
    // Open the drawer only once, after the last item
    chosen.forEach((item, index) => addToCart(item, { openDrawer: index === chosen.length - 1 }))
  }

  const toggle = (id) =>
    setSelectedIds(selectedIds.includes(id) ? selectedIds.filter((x) => x !== id) : [...selectedIds, id])

  // reduce adds up the prices of the ticked items
  const total = items
    .filter((item) => selectedIds.includes(item.id))
    .reduce((sum, item) => sum + item.price, 0)

  if (items.length === 0) return null

  return (
    <div className="border border-gray-200 p-6 lg:p-8">
      <h2 className="text-2xl font-bold text-black">Frequently Bought Together</h2>

      <div className="mt-6 flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div className="flex flex-wrap items-start gap-4">
          {items.map((item, index) => (
            <div key={item.id} className="flex items-start gap-4">
              {index > 0 && <FiPlus className="mt-20 text-muted" />}
              <div className="w-[160px]">
                <Link to={`/product/${item.id}`} className="block aspect-square overflow-hidden bg-card">
                  <img src={item.images[0]} alt={item.title} loading="lazy" className="h-full w-full object-cover" />
                </Link>
                <label className="mt-3 flex cursor-pointer items-start gap-2">
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(item.id)}
                    disabled={item.soldOut}
                    onChange={() => toggle(item.id)}
                    className="mt-1.5 h-4 w-4 accent-black"
                  />
                  <span className="text-[17px] leading-snug text-black">{item.title}</span>
                </label>
                <p className="mt-1 text-sm text-dark">
                  {item.soldOut ? "Sold out" : `$${item.price.toFixed(2)}`}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="md:w-[240px]">
          <p className="text-sm text-muted">Total price:</p>
          <p className="mt-1 text-2xl font-bold text-black">${total.toFixed(2)}</p>
          <button
            disabled={selectedIds.length === 0}
            onClick={addSelected}
            className="mt-4 w-full bg-primary px-5 py-3 text-sm font-bold tracking-wider text-white uppercase transition hover:bg-dark disabled:opacity-50"
          >
            Add selected items
          </button>
        </div>
      </div>
    </div>
  )
}

export default FrequentlyBought
