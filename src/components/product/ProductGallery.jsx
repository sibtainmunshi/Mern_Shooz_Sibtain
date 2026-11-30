import { useState } from "react"
import { FiChevronLeft, FiChevronRight } from "react-icons/fi"

// Big image with prev/next arrows, and a row of thumbnails underneath
function ProductGallery({ images, title }) {
  const [activeIndex, setActiveIndex] = useState(0)

  // % keeps the index inside the list: after the last image comes the first again
  const showPrevious = () => setActiveIndex((activeIndex - 1 + images.length) % images.length)
  const showNext = () => setActiveIndex((activeIndex + 1) % images.length)

  const arrowClass =
    "absolute top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xl shadow transition hover:bg-black hover:text-white"

  return (
    <div>
      <div className="relative aspect-[690/650] overflow-hidden bg-card">
        <img
          key={images[activeIndex]}
          src={images[activeIndex]}
          alt={`${title}, image ${activeIndex + 1} of ${images.length}`}
          className="h-full w-full animate-fade-in object-cover"
        />

        {images.length > 1 && (
          <>
            <button onClick={showPrevious} aria-label="Previous image" className={`${arrowClass} left-5`}>
              <FiChevronLeft />
            </button>
            <button onClick={showNext} aria-label="Next image" className={`${arrowClass} right-5`}>
              <FiChevronRight />
            </button>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="mt-5 grid grid-cols-5 gap-3">
          {images.map((image, index) => (
            <button
              key={image}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show image ${index + 1}`}
              aria-current={index === activeIndex}
              className={`aspect-square overflow-hidden bg-card transition ${
                index === activeIndex ? "ring-2 ring-black" : "opacity-70 hover:opacity-100"
              }`}
            >
              <img src={image} alt="" loading="lazy" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default ProductGallery
