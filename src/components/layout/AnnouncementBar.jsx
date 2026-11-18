import Marquee from "../common/Marquee"
import { offers } from "../../data/headerData"

function AnnouncementBar() {
  return (
    <Marquee
      items={offers}
      className="bg-linear-to-r from-[#8b6fd6] via-[#7a4f8f] to-[#c8403f] py-[11px] text-white"
      itemClassName="px-10 text-sm font-semibold"
    />
  )
}

export default AnnouncementBar
