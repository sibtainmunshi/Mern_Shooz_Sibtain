import useFetch from "./useFetch"
import { getBlogPosts } from "../services/api"

// Loads all blog posts, newest first
function useBlogPosts() {
  const { data, loading, error } = useFetch(getBlogPosts)

  // Copy before sorting: never change the array we received
  const posts = [...(data ?? [])].sort(
    (a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.id - b.id,
  )

  return { posts, loading, error }
}

export default useBlogPosts
