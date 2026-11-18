import { Link } from "react-router-dom"
import Container from "../common/Container"
import Newsletter from "./Newsletter"
import logo from "../../assets/logo.png"
import { footerColumns, contactInfo, paymentIcons } from "../../data/footerData"

function FooterColumn({ column }) {
  return (
    <div>
      <h4 className="mb-4 font-bold tracking-[0.1em] text-black uppercase">{column.title}</h4>
      <ul>
        {column.links.map((link) => (
          <li key={link.label}>
            <Link to={link.path} className="leading-8 text-black transition hover:text-primary">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Footer() {
  const [information, quickLinks, categories, support] = footerColumns
  const year = new Date().getFullYear()

  return (
    <footer className="mt-10">
      {/* Newsletter card overlaps the top edge of the footer */}
      <Newsletter />

      <div className="-mt-24 bg-[#eaeae2] pt-36 lg:-mt-40 lg:pt-52">
        <Container className="grid gap-10 pb-12 text-center sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          <FooterColumn column={information} />
          <FooterColumn column={quickLinks} />

          {/* Middle: logo and contact */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-block">
              <img src={logo} alt="Shooz" className="mx-auto w-[150px]" />
            </Link>
            <div className="mt-5 space-y-1 leading-[1.9] text-black">
              <p>T: {contactInfo.phone}</p>
              <p>E: {contactInfo.email}</p>
              <p>{contactInfo.address}</p>
            </div>
          </div>

          <FooterColumn column={categories} />
          <FooterColumn column={support} />
        </Container>

        {/* Bottom bar */}
        <div className="border-t border-black/10">
          <Container className="flex flex-col items-center justify-between gap-4 py-5 md:flex-row">
            <p className="text-sm text-black">
              Copyright © {year}{" "}
              <Link to="/" className="text-primary">
                Shooz
              </Link>
              . All rights reserved
            </p>

            <div className="flex gap-2 text-3xl">
              {paymentIcons.map((item) => (
                <item.icon key={item.id} title={item.label} className="text-dark" />
              ))}
            </div>
          </Container>
        </div>
      </div>
    </footer>
  )
}

export default Footer
