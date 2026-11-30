import Container from "../../components/common/Container"
import Button from "../../components/common/Button"
import Accordion from "../../components/common/Accordion"
import useCountdown from "../../hooks/useCountdown"
import { storeFeatures, faqs, SALE_ENDS_AT } from "../../data/productPageData"

// Full-width photo with centered white text on top
export function ImageBanner({ image, eyebrow, title, text }) {
  return (
    <section className="relative flex min-h-[420px] items-center overflow-hidden lg:h-[550px]">
      <img src={image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-black/40"></div>
      <Container className="relative py-16 text-center text-white">
        {eyebrow && <p className="mb-5 text-sm font-semibold tracking-widest uppercase">{eyebrow}</p>}
        <h2 className="text-3xl font-bold md:text-5xl">{title}</h2>
        {text && <p className="mx-auto mt-5 max-w-[760px] leading-[1.7] text-white/90">{text}</p>}
      </Container>
    </section>
  )
}

// Two overlapping photos on the left, text and button on the right
export function ModernEdge() {
  return (
    <section className="py-16 lg:py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="relative pb-20 lg:pr-28">
          <img
            src="/images/banners/pd-modern-1.webp"
            alt="Woman tying her running shoes"
            loading="lazy"
            className="aspect-[3/4] w-full max-w-[590px] object-cover"
          />
          <img
            src="/images/banners/pd-modern-2.webp"
            alt="Man tying sneakers"
            loading="lazy"
            className="absolute right-0 bottom-0 w-[45%] border-8 border-white object-cover"
          />
        </div>
        <div>
          <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-dark/70 uppercase">
            Classic meets contemporary
          </p>
          <h2 className="text-3xl font-bold text-black lg:text-[40px]">Timeless Styles With A Modern Edge</h2>
          <p className="mt-5 leading-[1.7] text-dark">
            Experience the best of both worlds with our collection that seamlessly blends timeless classics with
            modern twists. Elevate your wardrobe with pieces that stand the test of time while embracing the latest
            fashion innovations. Shop now for exclusive discounts.
          </p>
          <Button to="/shop" className="mt-8">
            Discover now
          </Button>
        </div>
      </Container>
    </section>
  )
}

export function FeaturesBar() {
  return (
    <section className="bg-light py-12">
      <Container className="grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
        {storeFeatures.map((feature) => (
          <div key={feature.id}>
            <feature.icon className="mx-auto text-4xl text-black" />
            <h3 className="mt-4 text-lg font-bold text-black">{feature.title}</h3>
            <p className="mt-1 text-sm text-muted">{feature.text}</p>
          </div>
        ))}
      </Container>
    </section>
  )
}

export function FaqSection() {
  return (
    <section className="py-16 lg:py-20">
      <Container>
        <h2 className="text-center text-4xl font-bold text-black lg:text-[50px]">FAQs</h2>
        <p className="mt-3 text-center text-muted">Have a question ? We are here to help.</p>
        <div className="mx-auto mt-10 max-w-[1050px] border-t border-gray-200">
          {faqs.map((faq) => (
            <Accordion key={faq.id} title={faq.question}>
              {faq.answer}
            </Accordion>
          ))}
        </div>
      </Container>
    </section>
  )
}

// Black bar with a live countdown until the sale ends
export function SaleEvent() {
  const { days, hours, minutes, seconds, isOver } = useCountdown(SALE_ENDS_AT)
  const pad = (n) => String(n).padStart(2, "0")

  return (
    <Container>
      <div className="flex flex-col items-center gap-6 bg-black px-8 py-8 text-center text-white lg:flex-row lg:justify-between lg:text-left">
        <div>
          <h2 className="text-3xl font-bold">Sale Event</h2>
          <p className="mt-2 text-white/80">
            We&apos;ve refreshed our sale with discounts of up to 50% on select styles.
          </p>
        </div>

        <div className="rounded bg-[#fdf1c7] px-5 py-3 font-semibold text-black" aria-live="polite">
          {isOver ? "Deal ended" : `${days}d ${pad(hours)}h ${pad(minutes)}m ${pad(seconds)}s`}
        </div>

        <Button
          to="/shop"
          className="border border-white bg-transparent! px-8! hover:bg-white! hover:text-black!"
        >
          Shop collection
        </Button>
      </div>
    </Container>
  )
}
