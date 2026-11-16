import { Link } from "react-router-dom"
import { FiArrowRight } from "react-icons/fi"

const variants = {
  primary: "bg-primary px-9 py-4 text-white hover:bg-dark",
  link: "border-b border-current pb-1 hover:text-primary",
}

function Button({ children, to = "/", variant = "primary", className = "" }) {
  return (
    <Link
      to={to}
      className={`inline-flex items-center gap-3 text-sm font-bold uppercase tracking-wider transition duration-300 ${variants[variant]} ${className}`}
    >
      {children}
      {variant === "primary" && <FiArrowRight />}
    </Link>
  )
}

export default Button