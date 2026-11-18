import { useState } from "react"
import Container from "../common/Container"

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function Newsletter() {
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState({ type: "", text: "" })

  function handleSubmit(event) {
    event.preventDefault() // stop the browser from reloading the page

    if (!EMAIL_PATTERN.test(email)) {
      setMessage({ type: "error", text: "Please enter a valid email address." })
      return
    }

    setMessage({ type: "success", text: "Thanks for subscribing!" })
    setEmail("")
  }

  return (
    <Container className="relative z-10">
      <div className="grid overflow-hidden bg-primary lg:grid-cols-[1fr_auto]">
        <div className="p-8 text-white lg:p-12">
          <h2 className="text-3xl leading-[1.3] font-bold uppercase lg:text-[50px]">
            Subscribe to our news articles
          </h2>

          <form onSubmit={handleSubmit} className="mt-6 flex max-w-[480px]" noValidate>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Your email"
              aria-label="Email address"
              className="h-[50px] min-w-0 flex-1 bg-white px-4 text-dark outline-none"
            />
            <button
              type="submit"
              className="h-[50px] bg-black px-6 font-medium text-white uppercase transition hover:bg-dark"
            >
              Subscribe
            </button>
          </form>

          {message.text && (
            <p className={`mt-3 text-sm ${message.type === "error" ? "text-yellow-200" : "text-white"}`}>
              {message.text}
            </p>
          )}
        </div>

        <img
          src="/images/banners/newsletter.webp"
          alt="Sneaker"
          className="hidden h-full w-[600px] object-cover lg:block"
        />
      </div>
    </Container>
  )
}

export default Newsletter
