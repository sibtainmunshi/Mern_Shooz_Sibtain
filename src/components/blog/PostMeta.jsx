import { FiCalendar, FiUser, FiMessageSquare } from "react-icons/fi"
import { formatShortDate } from "../../utils/formatDate"

// "📅 Oct 28, 2024   👤 Qodex Web   💬 0 Comments". `showAuthor` hides the author on small cards.
function PostMeta({ post, showAuthor = true, className = "" }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-5 gap-y-1 text-sm ${className}`}>
      <span className="flex items-center gap-1.5">
        <FiCalendar />
        <time dateTime={post.publishedAt}>{formatShortDate(post.publishedAt)}</time>
      </span>
      {showAuthor && (
        <span className="flex items-center gap-1.5">
          <FiUser /> {post.author}
        </span>
      )}
      <span className="flex items-center gap-1.5">
        <FiMessageSquare /> {post.comments} Comments
      </span>
    </div>
  )
}

export default PostMeta
