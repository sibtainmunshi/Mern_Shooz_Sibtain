function SectionHeading({ eyebrow, title, subtitle, className = "" }) {
  return (
    <div className={`text-center ${className}`}>
      {eyebrow && (
        <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-dark/70 uppercase">
          {eyebrow}
        </p>
      )}

      <h2 className="text-3xl font-bold text-black md:text-4xl lg:text-[50px] lg:leading-[1.2]">
        {title}
      </h2>

      {subtitle && <p className="mx-auto mt-4 max-w-md text-dark/70">{subtitle}</p>}
    </div>
  )
}

export default SectionHeading
