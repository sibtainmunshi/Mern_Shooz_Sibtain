import Container from "../../components/common/Container"
import SectionHeading from "../../components/common/SectionHeading"
import Button from "../../components/common/Button"
import { styleCards } from "../../data/homeData"

// One image card with text on top. `tall` is used for the 3 cards of the first row.
function StyleCard({ card, tall }) {
  return (
    <div
      className={`group relative overflow-hidden rounded-md ${
        tall ? "aspect-[3/2]" : "aspect-[3/2] md:aspect-[700/370]"
      }`}
    >
      <img
        src={card.image}
        alt={card.title}
        className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-black/20"></div>

      <div className="relative flex h-full flex-col justify-center p-7 text-white lg:p-12">
        <p className="mb-4 text-xs font-bold tracking-[0.15em] uppercase">{card.eyebrow}</p>
        <h3 className="mb-6 max-w-[340px] text-2xl leading-[1.3] font-bold lg:text-3xl">
          {card.title}
        </h3>
        <Button to={card.link} variant="link" className="self-start text-white">
          Shop Now
        </Button>
      </div>
    </div>
  )
}

function StyleGrid() {
  const firstRow = styleCards.slice(0, 3)
  const secondRow = styleCards.slice(3)

  return (
    <section className="bg-dark py-16 text-white lg:py-20">
      <Container>
        <SectionHeading
          eyebrow="Fashion sneakers"
          title="Timeless styles for everyday wear"
          subtitle="High-performance footwear for sports and workouts"
          dark
        />

        <div className="mt-10 grid gap-5 md:grid-cols-3 lg:mt-12 lg:gap-[30px]">
          {firstRow.map((card) => (
            <StyleCard key={card.id} card={card} tall />
          ))}
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2 lg:mt-[30px] lg:gap-[30px]">
          {secondRow.map((card) => (
            <StyleCard key={card.id} card={card} />
          ))}
        </div>
      </Container>
    </section>
  )
}

export default StyleGrid
