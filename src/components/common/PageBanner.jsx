import { Link } from "react-router-dom"
import Container from "./Container"

function PageBanner({ title, image, crumbs = [] }) {
  return (
    <>
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="border-b border-gray-100">
        <Container className="flex items-center gap-2 py-4 text-sm">
          <Link to="/" className="text-primary hover:underline">
            Home
          </Link>

          {crumbs.map((crumb) => (
            <span key={crumb.label} className="flex items-center gap-2">
              <span>/</span>
              {crumb.path ? (
                <Link to={crumb.path} className="hover:text-primary">
                  {crumb.label}
                </Link>
              ) : (
                <span>{crumb.label}</span>
              )}
            </span>
          ))}
        </Container>
      </nav>

      {/* Banner */}
      <section className="relative flex h-[220px] items-center justify-center overflow-hidden md:h-[350px]">
        <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-black/30"></div>
        <h1 className="relative text-3xl font-bold text-white md:text-[40px]">{title}</h1>
      </section>
    </>
  )
}

export default PageBanner
