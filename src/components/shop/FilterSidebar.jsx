import FilterGroup from "./FilterGroup"
import PriceRange from "./PriceRange"
import ShowMoreList from "./ShowMoreList"
import { shopCollections, colorSwatches } from "../../data/shopData"
import { countValues, productValues } from "../../utils/filterProducts"

const SIZE_ORDER = ["XS", "S", "M", "L", "XL"]

// One checkbox row: "☐ AirWalk (1)"
function CheckboxRow({ label, count, checked, onChange }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 py-1.5 text-[17px] text-dark">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="h-[18px] w-[18px] cursor-pointer accent-black"
      />
      <span>
        {label} ({count})
      </span>
    </label>
  )
}

function FilterSidebar({
  products,
  collection,
  onCollectionChange,
  filters,
  onToggle,
  price,
  maxPrice,
  onPriceChange,
  onClearAll,
  hasActiveFilters,
}) {
  // All counts are calculated from the real data, so they are always correct
  const collectionCounts = countValues(products, (product) => product.collections)
  const counts = Object.fromEntries(
    Object.keys(productValues).map((group) => [group, countValues(products, productValues[group])]),
  )

  // Sorted list of [value, count] pairs for a group, e.g. [["AirWalk", 1], ["BoldWalks", 1]]
  const entriesOf = (group) => Object.entries(counts[group]).sort(([a], [b]) => a.localeCompare(b))

  // Renders a checkbox list for any group; used by Brand, Material, More filters, Product type
  const checkboxItem = (group) => ([value, count]) => (
    <CheckboxRow
      key={value}
      label={value}
      count={count}
      checked={filters[group].includes(value)}
      onChange={() => onToggle(group, value)}
    />
  )

  const sizes = Object.keys(counts.sizes).sort((a, b) => SIZE_ORDER.indexOf(a) - SIZE_ORDER.indexOf(b))

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-[28px] font-semibold text-black">Filter:</h2>
        {hasActiveFilters && (
          <button onClick={onClearAll} className="text-sm text-primary underline underline-offset-4">
            Clear all
          </button>
        )}
      </div>

      <FilterGroup title="Collection">
        <ul className="space-y-2">
          {shopCollections.map((col) => {
            const isActive = collection === col.slug
            return (
              <li key={col.id}>
                <button
                  onClick={() => onCollectionChange(isActive ? "" : col.slug)}
                  className={`text-left text-[17px] transition hover:text-primary ${
                    isActive ? "font-semibold text-primary" : "text-dark"
                  }`}
                >
                  {col.name} ({collectionCounts[col.slug] || 0})
                </button>
              </li>
            )
          })}
        </ul>
      </FilterGroup>

      <FilterGroup title="Availability">
        <CheckboxRow
          label="In stock"
          count={counts.availability.in || 0}
          checked={filters.availability.includes("in")}
          onChange={() => onToggle("availability", "in")}
        />
        <CheckboxRow
          label="Out of stock"
          count={counts.availability.out || 0}
          checked={filters.availability.includes("out")}
          onChange={() => onToggle("availability", "out")}
        />
      </FilterGroup>

      <FilterGroup title="Price">
        <PriceRange max={maxPrice} value={price} onChange={onPriceChange} />
      </FilterGroup>

      <FilterGroup title="Brand">
        <ShowMoreList items={entriesOf("brands")} limit={12} renderItem={checkboxItem("brands")} />
      </FilterGroup>

      <FilterGroup title="Color">
        <ShowMoreList
          items={entriesOf("colors")}
          limit={12}
          className="flex flex-wrap gap-3"
          renderItem={([color, count]) => {
            const isSelected = filters.colors.includes(color)
            return (
              <button
                key={color}
                type="button"
                title={`${color} (${count})`}
                aria-label={`${color} (${count})`}
                aria-pressed={isSelected}
                onClick={() => onToggle("colors", color)}
                className={`h-[38px] w-[38px] rounded-full p-[3px] transition ${
                  isSelected ? "ring-2 ring-black" : "hover:ring-1 hover:ring-gray-400"
                }`}
              >
                <span
                  className="block h-full w-full rounded-full border border-black/10"
                  style={{ backgroundColor: colorSwatches[color] || "#ddd" }}
                ></span>
              </button>
            )
          }}
        />
      </FilterGroup>

      <FilterGroup title="Material">
        <ShowMoreList items={entriesOf("materials")} limit={10} renderItem={checkboxItem("materials")} />
      </FilterGroup>

      <FilterGroup title="More filters">
        <ShowMoreList items={entriesOf("tags")} limit={10} renderItem={checkboxItem("tags")} />
      </FilterGroup>

      <FilterGroup title="Size">
        <div className="flex flex-wrap gap-4">
          {sizes.map((size) => {
            const isSelected = filters.sizes.includes(size)
            return (
              <button
                key={size}
                type="button"
                title={`${size} (${counts.sizes[size]})`}
                aria-pressed={isSelected}
                onClick={() => onToggle("sizes", size)}
                className={`flex h-[38px] w-[38px] items-center justify-center border transition ${
                  isSelected ? "border-black bg-black text-white" : "border-gray-200 text-dark hover:border-black"
                }`}
              >
                {size}
              </button>
            )
          })}
        </div>
      </FilterGroup>

      <FilterGroup title="Product type">
        <ShowMoreList items={entriesOf("types")} limit={12} renderItem={checkboxItem("types")} />
      </FilterGroup>
    </div>
  )
}

export default FilterSidebar
