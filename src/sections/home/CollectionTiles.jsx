import { Link } from "react-router-dom"
import Container from "../../components/common/Container"
import SectionHeading from "../../components/common/SectionHeading"
import { collectionTiles } from "../../data/homeData"

function CollectionTiles() {
  return (
    <section className="py-16 lg:py-20">
      <Container>
        <SectionHeading
          eyebrow="Stylish and comfortable for every season"
          title="Boots & Booties"
          subtitle="Check out our collection of the top New Products that encourage conversion."
        />

        <div className="mt-10 grid grid-cols-2 gap-4 md:gap-[30px] lg:mt-12 lg:grid-cols-4">
          {collectionTiles.map((item) => (
            <Link
              key={item.id}
              to={item.link}
              className="group relative block aspect-square overflow-hidden bg-card"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />

              {/* Label box: turns wine-colored when the tile is hovered */}
              <div className="absolute inset-x-3 bottom-3 flex h-12 items-center justify-center gap-1.5 bg-white px-3 text-center text-black transition duration-300 group-hover:bg-primary group-hover:text-white md:inset-x-[35px] md:bottom-[25px] md:h-14">
                <h3 className="text-sm font-bold md:text-lg">{item.title}</h3>
                <span className="text-sm opacity-70 md:text-base">{item.count}</span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default CollectionTiles
