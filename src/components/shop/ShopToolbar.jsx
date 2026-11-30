import { FiSliders } from "react-icons/fi"
import { sortOptions } from "../../utils/filterProducts"

const columnOptions = [2, 3, 4]

function ShopToolbar({ columns, onColumnsChange, sortBy, onSortChange, count, onOpenFilters }) {
  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        {/* Mobile only: opens the filter drawer */}
        <button
          onClick={onOpenFilters}
          className="flex h-10 items-center gap-2 border border-gray-200 px-4 text-sm font-medium lg:hidden"
        >
          <FiSliders /> Filter
        </button>

        {/* Desktop only: 2 / 3 / 4 column grid toggle */}
        <div className="hidden border border-gray-200 lg:flex">
          {columnOptions.map((n) => (
            <button
              key={n}
              onClick={() => onColumnsChange(n)}
              aria-label={`Show ${n} columns`}
              aria-pressed={columns === n}
              className={`flex h-10 w-12 items-center justify-center gap-[3px] border-l border-gray-200 first:border-l-0 ${
                columns === n ? "bg-light text-black" : "text-muted hover:text-black"
              }`}
            >
              {/* Draw n thin vertical bars */}
              {Array.from({ length: n }, (_, i) => (
                <span key={i} className="h-4 w-[2px] bg-current"></span>
              ))}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-6 lg:gap-12">
        <label className="flex items-center gap-3 text-[17px]">
          <span className="hidden font-semibold text-black sm:inline">Sort By:</span>
          <select
            value={sortBy}
            onChange={(event) => onSortChange(event.target.value)}
            className="cursor-pointer bg-transparent text-dark outline-none"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <p className="text-[17px] font-semibold text-black">
          {count} {count === 1 ? "Product" : "Products"}
        </p>
      </div>
    </div>
  )
}

export default ShopToolbar
