import { useState } from "react"
import { FiChevronDown } from "react-icons/fi"

// A collapsible block in the sidebar: a title row that opens/closes its content.
// Each group keeps its own open/closed state.
function FilterGroup({ title, children, defaultOpen = true }) {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  return (
    <div className="border-t border-gray-200 py-6">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between text-lg font-medium text-black"
      >
        {title}
        <FiChevronDown className={`transition duration-300 ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && <div className="mt-5">{children}</div>}
    </div>
  )
}

export default FilterGroup
