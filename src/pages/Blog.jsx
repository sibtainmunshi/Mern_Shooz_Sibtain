import { useEffect } from "react"
import Container from "../components/common/Container"
import BlogCard from "../components/blog/BlogCard"
import FeaturedPosts from "../sections/blog/FeaturedPosts"
import useBlogPosts from "../hooks/useBlogPosts"

function Blog() {
  const { posts, loading, error } = useBlogPosts()

  useEffect(() => {
    document.title = "Blog – Shooz"
    return () => {
      document.title = "Shooz"
    }
  }, [])

  if (loading) {
    return (
      <Container className="grid animate-pulse gap-8 py-16 md:grid-cols-2">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="aspect-[690/460] bg-gray-100"></div>
        ))}
      </Container>
    )
  }

  if (error) {
    return (
      <Container className="py-24 text-center">
        <h1 className="text-3xl font-bold text-black">Could not load the blog</h1>
        <p className="mt-3 text-muted">{error}</p>
      </Container>
    )
  }

  return (
    <>
      <FeaturedPosts posts={posts.slice(0, 3)} />

      <section className="py-16 lg:py-20">
        <Container className="grid gap-x-[30px] gap-y-10 md:grid-cols-2">
          {posts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </Container>
      </section>
    </>
  )
}

export default Blog
