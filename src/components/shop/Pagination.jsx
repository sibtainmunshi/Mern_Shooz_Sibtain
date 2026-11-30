import { FiChevronLeft, FiChevronRight } from "react-icons/fi"

// [1, 2, ..., totalPages]
const range = (count) => Array.from({ length: count }, (_, i) => i + 1)

function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null

  const boxClass = "flex h-10 w-10 items-center justify-center border text-[17px] transition"

  return (
    <nav aria-label="Pagination" className="mt-14 flex justify-center gap-4">
      {currentPage > 1 && (
        <button
          onClick={() => onPageChange(currentPage - 1)}
          aria-label="Previous page"
          className={`${boxClass} border-gray-200 hover:border-black`}
        >
          <FiChevronLeft />
        </button>
      )}

      {range(totalPages).map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          aria-current={page === currentPage ? "page" : undefined}
          className={`${boxClass} ${
            page === currentPage
              ? "border-primary bg-primary text-white"
              : "border-gray-200 text-dark hover:border-black"
          }`}
        >
          {page}
        </button>
      ))}

      {currentPage < totalPages && (
        <button
          onClick={() => onPageChange(currentPage + 1)}
          aria-label="Next page"
          className={`${boxClass} border-gray-200 hover:border-black`}
        >
          <FiChevronRight />
        </button>
      )}
    </nav>
  )
}

export default Pagination
