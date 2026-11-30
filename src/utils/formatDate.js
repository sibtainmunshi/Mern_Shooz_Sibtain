// The reference site shows the same date in three styles. Intl.DateTimeFormat is built into
// JavaScript and formats dates for any locale, so we never build date strings by hand.

// "2024-10-28" is read as UTC midnight; formatting in UTC keeps the day from shifting
// in time zones behind UTC.
const toDate = (isoDate) => new Date(`${isoDate}T00:00:00Z`)

// October 28, 2024
export const formatLongDate = (isoDate) =>
  new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }).format(
    toDate(isoDate),
  )

// Oct 28, 2024
export const formatShortDate = (isoDate) =>
  new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(
    toDate(isoDate),
  )

// 10-28-2024
export const formatNumericDate = (isoDate) => {
  const [year, month, day] = isoDate.split("-")
  return `${month}-${day}-${year}`
}
