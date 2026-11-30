import { Link } from "react-router-dom"
import { FiChevronRight } from "react-icons/fi"
import { formatNumericDate } from "../../utils/formatDate"

// Post card for the blog grid: image on top, text in a bordered box below
function BlogCard({ post }) {
  const url = `/blog/${post.slug}`

  return (
    <article className="group">
      <Link to={url} className="block aspect-[690/460] overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
      </Link>

      <div className="border border-t-0 border-gray-200 p-6 lg:px-6 lg:py-7">
        <p className="flex items-center gap-2 text-xs text-muted uppercase">
          <time dateTime={post.publishedAt}>{formatNumericDate(post.publishedAt)}</time>
          <span className="h-3 w-px bg-gray-300"></span>
          {post.comments} comments
        </p>

        <h2 className="mt-3 text-xl font-bold text-black lg:text-[22px]">
          <Link to={url} className="transition hover:text-primary">
            {post.title}
          </Link>
        </h2>

        <span className="mt-4 block h-px w-10 bg-gray-300"></span>

        <p className="mt-4 leading-[1.7] text-dark">{post.excerpt}</p>

        <Link
          to={url}
          className="mt-6 inline-flex items-center gap-2 bg-primary px-4 py-2.5 text-sm font-bold tracking-wider text-white uppercase transition hover:bg-dark"
        >
          Read more <FiChevronRight />
        </Link>
      </div>
    </article>
  )
}

export default BlogCard
