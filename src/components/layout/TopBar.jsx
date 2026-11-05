import Container from "../common/Container"
import { socialLinks } from "../../data/headerData"

function TopBar() {
  return (
    <div className="hidden border-b border-gray-200 bg-light md:block">
      <Container className="flex items-center justify-between py-2.5 text-sm">
        <p>One Day Delivery Available</p>

        <div className="flex items-center gap-8">
          <div className="flex gap-1.5">
            <a href="#" className="hover:text-primary">Login</a>
            <span>/</span>
            <a href="#" className="hover:text-primary">Register</a>
          </div>

          <div className="flex gap-5">
            {socialLinks.map((item) => (
              <a key={item.id} href={item.url} className="transition hover:text-primary">
                <item.icon />
              </a>
            ))}
          </div>
        </div>
      </Container>
    </div>
  )
}

export default TopBar