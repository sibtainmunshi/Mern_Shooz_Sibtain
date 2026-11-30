import { FiPackage } from "react-icons/fi"
import { FREE_SHIPPING_THRESHOLD } from "../../store/cartSlice"

// "Spend $958.00 for Free Shipping" with a progress bar
function FreeShippingBar({ subtotal }) {
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)
  const percent = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)

  return (
    <div>
      <p className="flex items-center gap-2 text-sm text-black">
        <FiPackage />
        {remaining > 0 ? (
          <>
            Spend <strong>${remaining.toFixed(2)}</strong> for Free Shipping
          </>
        ) : (
          "You get free shipping!"
        )}
      </p>
      <div className="mt-2 h-1 w-full bg-gray-200">
        <div className="h-full bg-dark transition-all duration-500" style={{ width: `${percent}%` }}></div>
      </div>
    </div>
  )
}

export default FreeShippingBar
