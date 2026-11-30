import Breadcrumb from "./Breadcrumb"

function PageBanner({ title, image, crumbs = [] }) {
  return (
    <>
      <Breadcrumb crumbs={crumbs} />

      <section className="relative flex h-[220px] items-center justify-center overflow-hidden md:h-[350px]">
        <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-black/30"></div>
        <h1 className="relative text-3xl font-bold text-white md:text-[40px]">{title}</h1>
      </section>
    </>
  )
}

export default PageBanner
