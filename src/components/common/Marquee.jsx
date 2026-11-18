// Endless scrolling strip of text.
// The list is rendered twice and the strip moves by -50%, so the loop has no visible jump.
function Marquee({ items, className = "", itemClassName = "", separator = null }) {
  const loopItems = [...items, ...items]

  return (
    <div className={`overflow-hidden ${className}`}>
      <div className="flex w-max animate-marquee">
        {loopItems.map((text, index) => (
          <div key={index} className="flex shrink-0 items-center">
            <p className={`whitespace-nowrap ${itemClassName}`}>{text}</p>
            {separator}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Marquee
