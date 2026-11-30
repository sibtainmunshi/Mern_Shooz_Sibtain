import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { Swiper, SwiperSlide } from "swiper/react"
import { Pagination } from "swiper/modules"
import { FiChevronLeft, FiChevronRight } from "react-icons/fi"
import { FaFacebookF, FaTwitter, FaPinterestP } from "react-icons/fa"
import "swiper/css"
import "swiper/css/pagination"

import Container from "../components/common/Container"
import PostMeta from "../components/blog/PostMeta"
import CommentForm from "../components/blog/CommentForm"
import useBlogPosts from "../hooks/useBlogPosts"

// Turns one content block from blogs.json into the right HTML element
function ContentBlock({ block }) {
  if (block.type === "h2") return <h2 className="mt-10 text-2xl font-bold text-black">{block.text}</h2>
  if (block.type === "quote") {
    return (
      <blockquote className="my-8 border-l-4 border-primary bg-light px-6 py-5 text-lg text-black italic">
        {block.text}
      </blockquote>
    )
  }
  return <p className="mt-5 leading-[1.8] text-dark">{block.text}</p>
}

function BlogPost() {
  const { slug } = useParams()
  const { posts, loading, error } = useBlogPosts()
  const [swiper, setSwiper] = useState(null)

  const index = posts.findIndex((item) => item.slug === slug)
  const post = posts[index]
  const newerPost = posts[index - 1] // posts are newest first
  const olderPost = posts[index + 1]
  const otherPosts = posts.filter((item) => item.slug !== slug)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  useEffect(() => {
    if (post) document.title = `${post.title} – Shooz`
    return () => {
      document.title = "Shooz"
    }
  }, [post])

  if (loading) {
    return <div className="h-[350px] animate-pulse bg-gray-100"></div>
  }

  if (error || !post) {
    return (
      <Container className="py-24 text-center">
        <h1 className="text-3xl font-bold text-black">{error ? "Could not load this post" : "Post not found"}</h1>
        <Link to="/blog" className="mt-8 inline-block bg-primary px-8 py-4 text-sm font-bold text-white uppercase">
          Back to blog
        </Link>
      </Container>
    )
  }

  return (
    <>
      {/* Hero */}
      <section className="relative flex h-[300px] items-center overflow-hidden md:h-[350px]">
        <img src={post.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-black/45"></div>
        {/* Container already sets max-w-[1920px]; a second max-w on it would fight that class,
            so the narrow width goes on an inner div instead */}
        <Container className="relative w-full text-white">
          <div className="mx-auto max-w-[930px]">
            <h1 className="text-3xl leading-tight font-bold md:text-[34px]">{post.title}</h1>
            <PostMeta post={post} className="mt-4 text-white/90" />
          </div>
        </Container>
      </section>

      {/* Article */}
      <article className="py-12 lg:py-16">
        <Container>
          <div className="mx-auto max-w-[930px]">
            <p className="text-lg leading-[1.8] text-black">{post.excerpt}</p>
            {post.content.map((block, i) => (
              <ContentBlock key={i} block={block} />
            ))}

            <p className="mt-10 text-center">
              <Link to="/shop" className="font-semibold text-primary underline underline-offset-4">
                Explore our collections here
              </Link>
            </p>

            <div className="mt-10 flex justify-center gap-6 border-y border-gray-200 py-5 text-sm text-muted">
              <a href="#" className="flex items-center gap-2 hover:text-primary"><FaFacebookF /> Share</a>
              <a href="#" className="flex items-center gap-2 hover:text-primary"><FaTwitter /> Tweet</a>
              <a href="#" className="flex items-center gap-2 hover:text-primary"><FaPinterestP /> Pin it</a>
            </div>

            {/* Previous / next post */}
            <nav aria-label="Post navigation" className="mt-8 grid gap-6 sm:grid-cols-2">
              {olderPost ? (
                <Link to={`/blog/${olderPost.slug}`} className="group">
                  <span className="text-xs font-semibold tracking-widest text-muted uppercase">Previous post</span>
                  <span className="mt-2 block font-bold text-black group-hover:text-primary">{olderPost.title}</span>
                </Link>
              ) : (
                <span></span>
              )}
              {newerPost && (
                <Link to={`/blog/${newerPost.slug}`} className="group sm:text-right">
                  <span className="text-xs font-semibold tracking-widest text-muted uppercase">Next post</span>
                  <span className="mt-2 block font-bold text-black group-hover:text-primary">{newerPost.title}</span>
                </Link>
              )}
            </nav>

            <div className="mt-16">
              <CommentForm key={post.slug} />
            </div>
          </div>
        </Container>
      </article>

      {/* You may also like */}
      {otherPosts.length > 0 && (
        <section className="border-t border-gray-200 py-16 lg:py-20">
          <Container>
            <h2 className="mb-10 text-center text-4xl font-bold text-black lg:text-[50px]">You may also like</h2>

            <div className="relative">
              <Swiper
                modules={[Pagination]}
                onSwiper={setSwiper}
                spaceBetween={30}
                slidesPerView={1.2}
                pagination={{ clickable: true }}
                breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
                className="blog-swiper pb-12!"
              >
                {otherPosts.map((item) => (
                  <SwiperSlide key={item.id}>
                    <Link to={`/blog/${item.slug}`} className="group relative block aspect-square overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent"></div>
                      <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                        <PostMeta post={item} showAuthor={false} className="text-white/90" />
                        <h3 className="mt-2 text-xl font-bold">{item.title}</h3>
                      </div>
                    </Link>
                  </SwiperSlide>
                ))}
              </Swiper>

              <button
                onClick={() => swiper?.slidePrev()}
                aria-label="Previous"
                className="absolute top-[42%] left-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow hover:bg-black hover:text-white"
              >
                <FiChevronLeft />
              </button>
              <button
                onClick={() => swiper?.slideNext()}
                aria-label="Next"
                className="absolute top-[42%] right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow hover:bg-black hover:text-white"
              >
                <FiChevronRight />
              </button>
            </div>
          </Container>
        </section>
      )}
    </>
  )
}

export default BlogPost
