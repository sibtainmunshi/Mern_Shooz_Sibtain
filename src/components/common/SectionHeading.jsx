// `dark` switches the colors for sections that sit on a dark background
function SectionHeading({ eyebrow, title, subtitle, align = "center", dark = false, className = "" }) {
  const alignClass = align === "left" ? "text-left" : "text-center"
  const mutedColor = dark ? "text-white/80" : "text-dark/70"

  return (
    <div className={`${alignClass} ${className}`}>
      {eyebrow && (
        <p className={`mb-4 text-xs font-semibold tracking-[0.2em] uppercase ${mutedColor}`}>
          {eyebrow}
        </p>
      )}

      <h2
        className={`text-3xl font-bold md:text-4xl lg:text-[50px] lg:leading-[1.2] ${
          dark ? "text-white" : "text-black"
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-3 max-w-[380px] leading-[1.6] ${mutedColor} ${
            align === "left" ? "" : "mx-auto"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}

export default SectionHeading
