import { Link } from "react-router-dom"
import Container from "../../components/common/Container"

function StoreStrip() {
  return (
    <section className="bg-linear-to-r from-[#956dc2] via-[#4e4991] via-20% to-[#b93d46] text-white">
      <Container className="flex flex-col items-center justify-center gap-5 py-8 text-center md:flex-row md:justify-around md:py-[30px] md:text-left">
        <h3 className="text-lg font-medium">Discover Our Stores: Your Local Shoe Haven</h3>
        <Link
          to="/stores"
          className="inline-flex h-12 w-40 items-center justify-center bg-[#4e4991] text-sm font-semibold tracking-wider uppercase transition hover:bg-white hover:text-[#4e4991]"
        >
          Find Store
        </Link>
      </Container>
    </section>
  )
}

export default StoreStrip
