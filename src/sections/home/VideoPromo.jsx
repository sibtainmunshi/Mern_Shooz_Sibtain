import { FaPlay } from "react-icons/fa"
import Container from "../../components/common/Container"
import SectionHeading from "../../components/common/SectionHeading"
import Button from "../../components/common/Button"

function VideoPromo() {
  return (
    <section className="py-16 lg:py-20">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-[30px]">
        {/* Text */}
        <div className="lg:pr-12">
          <SectionHeading
            align="left"
            eyebrow="Our most popular styles"
            title="Save big on shoes from last season"
            className="max-w-[460px]"
          />
          <div className="mt-6 space-y-5 leading-[1.6] text-dark">
            <p>
              Morbi natoque id finibus natoque sapien turpis elementum maximus. Sociosqu auctor a urna
              consequat laoreet nisi accumsan magna. Adipiscing vulputate nec euismod, a aliquam enim.
              Mi facilisi ex est habitant lacus sagittis vitae.
            </p>
            <p>
              Molestie dolor mus vitae penatibus sed lectus convallis ut neque. Leo elementum euismod
              penatibus cras sociosqu aliquet tellus.
            </p>
          </div>
          <Button to="/shop" className="mt-8">
            Shop Now
          </Button>
        </div>

        {/* Image with rotating text badge and play button */}
        <div className="relative">
          <img src="/images/banners/video-pic.webp" alt="Sneakers collection" className="w-full" />

          {/* Rotating circular text: an SVG path shaped like a circle, text follows it */}
          <svg
            viewBox="0 0 100 100"
            className="absolute top-[50%] left-[30%] w-[20%] animate-[spin_12s_linear_infinite] text-white"
            aria-hidden="true"
          >
            <defs>
              <path id="badge-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
            </defs>
            <text className="fill-current text-[10px] font-semibold tracking-[0.3em] uppercase">
              <textPath href="#badge-circle">Fashion store • Fashion store •</textPath>
            </text>
          </svg>

          <button
            aria-label="Play video"
            className="absolute top-[45%] left-[60%] flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white text-white transition hover:bg-white hover:text-primary lg:h-[110px] lg:w-[110px]"
          >
            <FaPlay className="ml-1" />
          </button>
        </div>
      </Container>
    </section>
  )
}

export default VideoPromo
