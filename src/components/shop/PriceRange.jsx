// Two-handle price slider plus two number boxes.
// It is "controlled": the parent owns the value [low, high] and passes onChange.
function PriceRange({ max, value, onChange }) {
  const [low, high] = value

  // Keep the handles from crossing each other
  const setLow = (next) => onChange([Math.min(Number(next), high), high])
  const setHigh = (next) => onChange([low, Math.max(Number(next), low)])

  // Position of each handle as a percentage, used to draw the black bar between them
  const lowPercent = max ? (low / max) * 100 : 0
  const highPercent = max ? (high / max) * 100 : 100

  return (
    <div>
      <div className="relative h-6">
        {/* Grey track and black selected part */}
        <div className="absolute top-1/2 h-[3px] w-full -translate-y-1/2 bg-gray-200"></div>
        <div
          className="absolute top-1/2 h-[3px] -translate-y-1/2 bg-black"
          style={{ left: `${lowPercent}%`, right: `${100 - highPercent}%` }}
        ></div>

        {/* Two range inputs stacked on top of each other; only their thumbs are clickable */}
        <input
          type="range"
          min="0"
          max={max}
          step="1"
          value={low}
          onChange={(event) => setLow(event.target.value)}
          aria-label="Minimum price"
          className="range-thumb"
        />
        <input
          type="range"
          min="0"
          max={max}
          step="1"
          value={high}
          onChange={(event) => setHigh(event.target.value)}
          aria-label="Maximum price"
          className="range-thumb"
        />
      </div>

      <div className="mt-5 flex items-center gap-3">
        <label className="flex flex-1 items-center gap-2">
          $
          <input
            type="number"
            min="0"
            max={high}
            value={low}
            onChange={(event) => setLow(event.target.value)}
            className="h-11 w-full border border-gray-200 px-3 outline-none focus:border-black"
          />
        </label>
        <label className="flex flex-1 items-center gap-2">
          $
          <input
            type="number"
            min={low}
            max={max}
            value={high}
            onChange={(event) => setHigh(event.target.value)}
            className="h-11 w-full border border-gray-200 px-3 outline-none focus:border-black"
          />
        </label>
      </div>
    </div>
  )
}

export default PriceRange
