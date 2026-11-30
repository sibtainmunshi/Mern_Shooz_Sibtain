import { Link } from "react-router-dom"
import Container from "../../components/common/Container"
import { shopCollections } from "../../data/shopData"

function ShopCollections({ products = [], activeCollection = "" }) {
  // Real count from the loaded products; falls back to the static number while loading
  const getCount = (col) =>
    products.length > 0
      ? products.filter((product) => product.collections.includes(col.slug)).length
      : col.count

  return (
    <section className="pt-10 lg:pt-12">
      <Container>
        {/* Text links */}
        <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 border-b border-gray-200 pb-8 lg:pb-10">
          {shopCollections.map((col) => (
            <li key={col.id}>
              <Link
                to={`/shop?collection=${col.slug}`}
                className={`text-[17px] transition hover:text-primary ${
                  activeCollection === col.slug ? "font-semibold text-primary" : "text-dark"
                }`}
              >
                {col.name} <span className="ml-1 text-muted">({getCount(col)})</span>
              </Link>
            </li>
          ))}
        </ul>

        {/* Image cards */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-[30px] lg:mt-12 lg:grid-cols-5">
          {shopCollections.map((col) => (
            <Link
              key={col.id}
              to={`/shop?collection=${col.slug}`}
              className={`group relative block aspect-square overflow-hidden rounded-md ${
                activeCollection === col.slug ? "ring-4 ring-primary ring-offset-2" : ""
              }`}
            >
              <img
                src={col.image}
                alt={col.name}
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/10 p-4 transition group-hover:bg-black/30">
                <h3 className="text-center text-lg font-bold text-white drop-shadow md:text-[22px]">
                  {col.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default ShopCollections
