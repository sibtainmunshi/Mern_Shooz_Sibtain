import { Link } from "react-router-dom"
import Container from "./Container"

// "Home / Shop / Product name". Crumbs with a `path` are links, the last one is plain text.
function Breadcrumb({ crumbs = [] }) {
  return (
    <nav aria-label="Breadcrumb" className="border-b border-gray-100">
      <Container className="flex flex-wrap items-center gap-2 py-4 text-sm">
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
  )
}

export default Breadcrumb
