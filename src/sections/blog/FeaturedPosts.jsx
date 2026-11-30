import { useState } from "react"
import { Link } from "react-router-dom"
import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay } from "swiper/modules"
import { FiChevronLeft, FiChevronRight, FiMessageSquare } from "react-icons/fi"
import "swiper/css"
import { formatLongDate } from "../../utils/formatDate"

// Top of the blog page: one post per slide, text on the left, photo on the right
function FeaturedPosts({ posts }) {
  // Keep the Swiper instance so our own arrow buttons can call slidePrev / slideNext
  const [swiper, setSwiper] = useState(null)

  if (posts.length === 0) return null

  const arrowClass =
    "absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xl shadow transition hover:bg-black hover:text-white"

  return (
    <section className="relative bg-[#f7f7f7]">
      {/* rewind (not loop): loop needs at least twice as many slides as are visible, we only have 3 */}
      <Swiper modules={[Autoplay]} onSwiper={setSwiper} rewind autoplay={{ delay: 6000, disableOnInteraction: false }}>
        {posts.map((post) => (
          <SwiperSlide key={post.id}>
            <div className="grid lg:grid-cols-2">
              <div className="order-2 flex items-center px-6 py-10 sm:px-12 lg:order-1 lg:px-28 lg:py-0">
                <div className="max-w-[520px]">
                  <p className="text-xs font-semibold tracking-[0.2em] text-dark/70 uppercase">Featured post</p>
                  <h1 className="mt-4 text-3xl leading-tight font-bold text-black lg:text-[36px]">
                    <Link to={`/blog/${post.slug}`} className="transition hover:text-primary">
                      {post.title}
                    </Link>
                  </h1>
                  <p className="mt-5 flex flex-wrap items-center gap-3 text-sm text-muted">
                    <time dateTime={post.publishedAt}>{formatLongDate(post.publishedAt)}</time>
                    <span className="h-4 w-px bg-gray-300"></span>
                    {post.author}
                    <span className="h-4 w-px bg-gray-300"></span>
                    <span className="flex items-center gap-1.5">
                      <FiMessageSquare /> {post.comments} Comments
                    </span>
                  </p>
                  <p className="mt-5 leading-[1.7] text-dark">{post.excerpt}</p>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="mt-7 inline-flex items-center gap-2 bg-primary px-5 py-3 text-sm font-bold tracking-wider text-white uppercase transition hover:bg-dark"
                  >
                    Read more <FiChevronRight />
                  </Link>
                </div>
              </div>

              <div className="order-1 aspect-[4/3] lg:order-2 lg:aspect-auto lg:h-[550px]">
                <img src={post.image} alt={post.title} className="h-full w-full object-cover" />
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <button onClick={() => swiper?.slidePrev()} aria-label="Previous post" className={`${arrowClass} left-4 lg:left-5`}>
        <FiChevronLeft />
      </button>
      <button onClick={() => swiper?.slideNext()} aria-label="Next post" className={`${arrowClass} right-4 lg:right-5`}>
        <FiChevronRight />
      </button>
    </section>
  )
}

export default FeaturedPosts
