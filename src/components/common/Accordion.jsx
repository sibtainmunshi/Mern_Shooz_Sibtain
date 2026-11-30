import { useState } from "react"
import { FiMinus, FiPlus } from "react-icons/fi"

// A question/title row that opens and closes its content. Used by the product info and the FAQ.
function Accordion({ title, icon: Icon, children, defaultOpen = false, className = "" }) {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  return (
    <div className={`border-b border-gray-200 ${className}`}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 py-4 text-left font-medium text-black"
      >
        <span className="flex items-center gap-3">
          {Icon && <Icon className="text-lg" />}
          {title}
        </span>
        {isOpen ? <FiMinus className="shrink-0" /> : <FiPlus className="shrink-0" />}
      </button>

      {isOpen && <div className="pb-5 leading-[1.7] text-dark">{children}</div>}
    </div>
  )
}

export default Accordion
