import { Link } from "react-router-dom"
import { FiMessageSquare } from "react-icons/fi"
import Container from "../../components/common/Container"
import SectionHeading from "../../components/common/SectionHeading"
import { blogPosts } from "../../data/homeData"

// Small "Oct 28 2024 · 0 comments" line, used by both post styles
function PostMeta({ post }) {
  return (
    <div className="flex items-center gap-5 text-sm">
      <span>{post.date}</span>
      <span className="flex items-center gap-1.5">
        <FiMessageSquare /> {post.comments} comments
      </span>
    </div>
  )
}

function BlogSection() {
  const [featured, ...others] = blogPosts

  return (
    <section className="py-16 lg:py-20">
      <Container>
        <SectionHeading
          align="left"
          eyebrow="From the blog"
          title="Recently Our Posts"
          subtitle="Sit amet conse ctetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
        />

        <div className="mt-10 grid gap-[30px] lg:mt-12 lg:grid-cols-2">
          {/* Big featured post: text sits on top of the image */}
          <Link to={`/blog/${featured.slug}`} className="group relative block aspect-[3/2] overflow-hidden">
            <img
              src={featured.image}
              alt={featured.title}
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-6 text-white lg:p-12">
              <PostMeta post={featured} />
              <h3 className="mt-3 text-xl font-bold lg:text-2xl">{featured.title}</h3>
            </div>
          </Link>

          {/* Three small posts stacked */}
          <div className="flex flex-col justify-between gap-6">
            {others.map((post) => (
              <Link key={post.id} to={`/blog/${post.slug}`} className="group flex items-center gap-5 lg:gap-7">
                <div className="aspect-[3/2] w-[140px] shrink-0 overflow-hidden sm:w-[210px]">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="text-dark">
                  <PostMeta post={post} />
                  <h3 className="mt-2 text-lg font-bold text-black transition group-hover:text-primary lg:text-xl">
                    {post.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

export default BlogSection
