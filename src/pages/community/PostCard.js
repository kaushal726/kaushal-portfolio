import { Link } from "react-router-dom";
import Cover from "../../components/illustrations/Cover";
import { ARTICLE } from "../../content/community";
import { postPath } from "../../content/site";
import Byline from "./Byline";
import LikeButton from "./LikeButton";

const PostCard = ({ post }) => {
  const isArticle = post.kind === ARTICLE;
  return (
    <article className={`post-card post-card--${post.kind}`}>
      {isArticle && (
        <div className="post-card__cover">
          <Cover name={post.cover} />
        </div>
      )}
      <div className="post-card__body">
        <Byline post={post} showStatus />
        <h3>
          <Link to={postPath(post.id)}>{isArticle ? post.title : post.body}</Link>
        </h3>
        {isArticle && <p className="post-card__excerpt">{post.body}</p>}
        {post.status === "live" && post.likes !== undefined && <LikeButton post={post} />}
      </div>
    </article>
  );
};

export default PostCard;
