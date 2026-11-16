import Container from "../../components/common/Container"
import Button from "../../components/common/Button"
import { categoryBanners } from "../../data/homeData"

function CategoryBanners() {
  return (
    <section className="py-12 lg:py-16">
      <Container className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {categoryBanners.map((item) => (
          <div
            key={item.id}
            className="group relative h-[250px] overflow-hidden rounded-md lg:h-[300px]"
          >
            {/* Background image: zooms when the card is hovered */}
            <img
              src={item.image}
              alt={item.title}
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
            />

            {/* Text content */}
            <div className="relative flex h-full flex-col justify-center p-8">
              <p className="mb-4 text-xs font-bold tracking-[0.2em] uppercase">{item.eyebrow}</p>
              <h3 className="mb-6 text-2xl font-bold whitespace-pre-line lg:text-3xl">
                {item.title}
              </h3>
              <Button to={item.link} variant="link" className="self-start text-primary">
                Shop Now
              </Button>
            </div>
          </div>
        ))}
      </Container>
    </section>
  )
}

export default CategoryBanners
