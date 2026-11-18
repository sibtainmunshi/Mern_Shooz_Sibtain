import Container from "../../components/common/Container"
import SectionHeading from "../../components/common/SectionHeading"
import { brandLogos } from "../../data/homeData"

function BrandLogos() {
  return (
    <section className="bg-[#f9f9f9] py-16 lg:py-20">
      <Container>
        <SectionHeading
          title="Customer Feedback Highlights"
          subtitle="Laoreet ridiculus congue magna malesuada phasellus condimentum taciti mus primis."
        />

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:mt-12 lg:grid-cols-5 lg:gap-8">
          {brandLogos.map((brand) => (
            <div key={brand.id} className="flex h-[100px] items-center justify-center bg-white px-4">
              <img
                src={brand.image}
                alt={`Brand ${brand.id}`}
                className="max-h-16 w-auto opacity-50 transition duration-300 hover:opacity-100"
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default BrandLogos
