import { useState } from "react"

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const emptyForm = { name: "", email: "", message: "" }

// Returns an object with one message per invalid field, e.g. { email: "Enter a valid email" }
function validate(values) {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = "Please enter your name."
  if (!EMAIL_PATTERN.test(values.email)) errors.email = "Please enter a valid email address."
  if (values.message.trim().length < 10) errors.message = "Your comment should be at least 10 characters."
  return errors
}

function CommentForm() {
  // One state object for the whole form instead of one useState per field
  const [values, setValues] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  // One change handler for every input: the input's `name` decides which field to update
  function handleChange(event) {
    const { name, value } = event.target
    setValues({ ...values, [name]: value })
    if (errors[name]) setErrors({ ...errors, [name]: undefined }) // clear the error while typing
  }

  function handleSubmit(event) {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setSubmitted(true)
    setValues(emptyForm)
  }

  const inputClass = (field) =>
    `w-full border px-4 py-3 outline-none transition focus:border-black ${
      errors[field] ? "border-primary" : "border-gray-200"
    }`

  return (
    <div>
      <h2 className="text-center text-3xl font-bold text-black">Leave A Comment</h2>
      <p className="mt-3 text-center text-muted">
        Your email address will not be published. Required fields are marked *
      </p>

      {submitted && (
        <p role="status" className="mt-6 bg-green-50 px-4 py-3 text-center text-green-800">
          Thanks! Your comment was sent and will appear after it is approved.
        </p>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <input
              name="name"
              value={values.name}
              onChange={handleChange}
              placeholder="Name *"
              aria-label="Name"
              aria-invalid={Boolean(errors.name)}
              className={inputClass("name")}
            />
            {errors.name && <p className="mt-1 text-sm text-primary">{errors.name}</p>}
          </div>
          <div>
            <input
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              placeholder="Email *"
              aria-label="Email"
              aria-invalid={Boolean(errors.email)}
              className={inputClass("email")}
            />
            {errors.email && <p className="mt-1 text-sm text-primary">{errors.email}</p>}
          </div>
        </div>

        <div>
          <textarea
            name="message"
            rows="5"
            value={values.message}
            onChange={handleChange}
            placeholder="Message *"
            aria-label="Message"
            aria-invalid={Boolean(errors.message)}
            className={inputClass("message")}
          ></textarea>
          {errors.message && <p className="mt-1 text-sm text-primary">{errors.message}</p>}
        </div>

        <button
          type="submit"
          className="bg-primary px-8 py-3.5 text-sm font-bold tracking-wider text-white uppercase transition hover:bg-dark"
        >
          Post comment
        </button>
        <p className="text-center text-sm text-dark">
          Please note, comments must be approved before they are published
        </p>
      </form>
    </div>
  )
}

export default CommentForm
