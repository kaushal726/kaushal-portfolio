import Avatar from "../../components/ui/Avatar";
import { ARTICLE, statusText } from "../../content/community";
import { shortDate } from "../../lib/time";

const WORDS_PER_MINUTE = 200;

const detail = ({ kind, words, liveAt, createdAt }) => {
  const date = shortDate(liveAt ?? createdAt);
  return kind === ARTICLE ? `${Math.max(1, Math.round(words / WORDS_PER_MINUTE))} min read, ${date}` : date;
};

/** Who wrote it and when. `showStatus` adds a label to a post that isn't live. */
const Byline = ({ post, showStatus = false }) => (
  <div className="byline">
    <Avatar {...post.author} />
    <p>
      <b>{post.author.name}</b>
      {detail(post)}
    </p>
    {showStatus && statusText[post.status] && (
      <span className={`byline__status byline__status--${post.status}`}>{statusText[post.status]}</span>
    )}
  </div>
);

export default Byline;
