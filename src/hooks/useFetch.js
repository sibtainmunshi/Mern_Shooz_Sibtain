import { useEffect, useState } from "react"

// Generic data-loading hook. Pass any async function that returns data:
//   const { data, loading, error } = useFetch(getBlogPosts)
// The function should be defined outside the component (so it is the same on every render).
function useFetch(fetcher) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let ignore = false // becomes true if the component unmounts before the request finishes

    async function load() {
      try {
        const result = await fetcher()
        if (!ignore) setData(result)
      } catch (err) {
        if (!ignore) setError(err.message || "Something went wrong")
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    load()

    return () => {
      ignore = true
    }
  }, [fetcher])

  return { data, loading, error }
}

export default useFetch
