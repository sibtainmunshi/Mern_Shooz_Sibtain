import { useState } from "react"

// Shows the first `limit` items and a "+ Show more" / "- Show less" toggle for the rest.
// `renderItem` is a function the parent passes in, so this works for checkboxes, swatches, anything.
function ShowMoreList({ items, limit = 10, renderItem, className = "" }) {
  const [showAll, setShowAll] = useState(false)

  const visibleItems = showAll ? items : items.slice(0, limit)
  const hiddenCount = items.length - limit

  return (
    <>
      <div className={className}>{visibleItems.map(renderItem)}</div>

      {hiddenCount > 0 && (
        <button
          type="button"
          onClick={() => setShowAll(!showAll)}
          className="mt-4 ml-5 border-b border-current pb-0.5 text-[17px] text-dark transition hover:text-primary"
        >
          {showAll ? "- Show less" : "+ Show more"}
        </button>
      )}
    </>
  )
}

export default ShowMoreList
