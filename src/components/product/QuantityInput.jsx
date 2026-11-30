import { FiMinus, FiPlus } from "react-icons/fi"

// "−  1  +" box. Controlled: the parent keeps the number.
function QuantityInput({ value, onChange, min = 1, max = 99 }) {
  const setSafe = (next) => onChange(Math.min(max, Math.max(min, next || min)))

  return (
    <div className="flex h-12 w-[120px] items-center justify-between border border-gray-300">
      <button
        type="button"
        onClick={() => setSafe(value - 1)}
        disabled={value <= min}
        aria-label="Decrease quantity"
        className="flex h-full w-10 items-center justify-center disabled:opacity-30"
      >
        <FiMinus />
      </button>
      <input
        type="number"
        value={value}
        onChange={(event) => setSafe(Number(event.target.value))}
        aria-label="Quantity"
        className="w-10 [appearance:textfield] text-center outline-none [&::-webkit-inner-spin-button]:appearance-none"
      />
      <button
        type="button"
        onClick={() => setSafe(value + 1)}
        disabled={value >= max}
        aria-label="Increase quantity"
        className="flex h-full w-10 items-center justify-center disabled:opacity-30"
      >
        <FiPlus />
      </button>
    </div>
  )
}

export default QuantityInput
