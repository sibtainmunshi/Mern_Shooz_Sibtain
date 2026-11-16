import { offers } from "../../data/headerData"

function AnnouncementBar() {
  const items = [...offers, ...offers]

  return (
    <div className="overflow-hidden bg-linear-to-r from-[#8b6fd6] via-[#7a4f8f] to-[#c8403f] py-[11px] text-white">
      <div className="flex w-max animate-marquee">
        {items.map((text, index) => (
          <p key={index} className="px-10 text-sm font-semibold whitespace-nowrap">
            {text}
          </p>
        ))}
      </div>
    </div>
  )
}

export default AnnouncementBar