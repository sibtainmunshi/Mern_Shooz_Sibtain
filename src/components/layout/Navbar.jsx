import { useState } from "react"
import { Link, NavLink } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { FiSearch, FiUser, FiHeart, FiShoppingBag, FiMenu, FiX, FiChevronDown } from "react-icons/fi"
import Container from "../common/Container"
import { navLinks } from "../../data/headerData"
import { openCart, selectCartCount } from "../../store/cartSlice"
import logo from "../../assets/logo.png"

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const dispatch = useDispatch()

  // Read from the Redux store: updates automatically whenever the cart changes
  const cartCount = useSelector(selectCartCount)
  const wishlistCount = 0 // wishlist comes next

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white">
      <Container className="flex h-20 items-center justify-between lg:h-[102px]">

        {/* Mobile menu button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="text-2xl lg:hidden"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <FiX /> : <FiMenu />}
        </button>

        {/* Logo: flex-1 on desktop so the menu sits in the exact center */}
        <div className="lg:flex-1">
          <Link to="/" className="inline-block">
            <img src={logo} alt="Shooz" className="w-28 lg:w-[140px]" />
          </Link>
        </div>

        {/* Desktop links */}
        <ul className="hidden items-center gap-10 lg:flex">
          {navLinks.map((link) => (
            <li key={link.id} className="relative">
              <NavLink
                to={link.path}
                end
                className={({ isActive }) =>
                  `flex items-center gap-1 text-[17px] font-semibold tracking-wider transition hover:text-primary ${
                    isActive ? "text-primary underline decoration-2 underline-offset-8" : "text-black"
                  }`
                }
              >
                {link.label}
                {link.hasDropdown && <FiChevronDown className="text-xs" />}
              </NavLink>

              {link.badge && (
                <span className="absolute -top-5 -right-5 rounded-full bg-[#34BF49] px-2 py-0.5 text-[10px] font-semibold text-white">
                  {link.badge}
                </span>
              )}
            </li>
          ))}
        </ul>

        {/* Right icons */}
        <div className="flex items-center justify-end gap-5 text-[22px] lg:flex-1 lg:pr-4">
          <button className="transition hover:text-primary" aria-label="Search">
            <FiSearch />
          </button>
          <button className="hidden transition hover:text-primary sm:block" aria-label="Account">
            <FiUser />
          </button>
          <button className="relative transition hover:text-primary" aria-label="Wishlist">
            <FiHeart />
            <span className="absolute -right-2 -bottom-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] text-white">
              {wishlistCount}
            </span>
          </button>
          <button
            onClick={() => dispatch(openCart())}
            className="flex items-center gap-1 transition hover:text-primary"
            aria-label={`Open cart, ${cartCount} items`}
          >
            <FiShoppingBag />
            <span className="text-sm">({cartCount})</span>
          </button>
        </div>
      </Container>

      {/* Mobile menu */}
      {isMenuOpen && (
        <ul className="border-t border-gray-100 bg-white lg:hidden">
          {navLinks.map((link) => (
            <li key={link.id}>
              <NavLink
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className="block border-b border-gray-100 px-4 py-3 font-semibold"
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}

export default Navbar