import Marquee from "../../components/common/Marquee"
import { offers } from "../../data/headerData"

function PromoMarquee() {
  return (
    <Marquee
      items={offers}
      className="bg-linear-to-r from-[#4f7b2b] via-[#c97a1f] to-[#e63339] py-5 text-white"
      itemClassName="px-14 text-lg font-semibold lg:text-xl"
      separator={<span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#f5b21b]"></span>}
    />
  )
}

export default PromoMarquee
