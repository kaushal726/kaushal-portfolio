import { useState } from "react";
import Cover from "../../../components/illustrations/Cover";
import OwnerPage from "../../../components/layout/OwnerPage";
import ConfirmButton from "../../../components/ui/ConfirmButton";
import ReviewProblem from "../../../components/ui/ReviewProblem";
import { ARTICLE } from "../../../content/community";
import { useReviewList } from "../../../hooks/useReviewList";
import { approvePost, declinePost, listWaitingPosts, removePost } from "../../../lib/community";
import { linksIn } from "../../../lib/links";
import Byline from "../Byline";
import RichText from "../../../components/ui/RichText";
import "../../../styles/community.css";
import "../../../styles/article.css";
import "../../../styles/postReview.css";

/** Where every link in the post really goes, since the words of a link can say anything. */
const Links = ({ links }) => (
  <div className="review-post__links">
    <h3>Links in it</h3>
    <ul>
      {links.map((link) => (
        <li key={link}>{link}</li>
      ))}
    </ul>
  </div>
);

const ReviewedPost = ({ post }) => {
  const links = linksIn(post.body);
  return (
    <article className="review-post">
      {post.kind === ARTICLE && <Cover name={post.cover} />}
      <div className="review-post__text">
        <Byline post={post} />
        {post.title && <h2 className="title">{post.title}</h2>}
        <RichText source={post.body} />
        {links.length > 0 && <Links links={links} />}
      </div>
    </article>
  );
};

/** One post at a time, the one that has waited longest first. */
const WaitingPosts = () => {
  const { data: posts, busyId, error, retry, decide } = useReviewList(listWaitingPosts);
  const [skipped, setSkipped] = useState(0);
  const post = posts?.[skipped % posts.length];
  const isBusy = busyId !== null;

  return (
    <>
      {error && <ReviewProblem text={error} onRetry={retry} />}
      {!posts && !error && (
        <section className="panel" style={{ "--tint": "#F4F3F6" }}>
          <div className="review-post review-post--loading" role="status" aria-label="Loading the posts" />
        </section>
      )}
      {posts && (
        <section className="panel" style={{ "--tint": "#F4F3F6" }}>
          <div className="review-post__top">
            <h2 className="subtitle">
              {post ? `${posts.length} waiting` : "Nothing to review. New posts show up here first."}
            </h2>
            {posts.length > 1 && (
              <button type="button" className="pill" disabled={isBusy} onClick={() => setSkipped(skipped + 1)}>
                Later
              </button>
            )}
          </div>
          {post && (
            <>
              <ReviewedPost key={`${post.id}.${post.revision}`} post={post} />
              <div className="row review-post__actions" key={post.id}>
                <button
                  type="button"
                  className="button"
                  disabled={isBusy}
                  onClick={() => decide(post.id, () => approvePost(post))}
                >
                  Publish
                </button>
                <button
                  type="button"
                  className="pill"
                  disabled={isBusy}
                  onClick={() => decide(post.id, () => declinePost(post))}
                >
                  Don’t publish
                </button>
                <ConfirmButton
                  question="Delete for good?"
                  disabled={isBusy}
                  onConfirm={() => decide(post.id, () => removePost(post.id))}
                >
                  Delete
                </ConfirmButton>
              </div>
            </>
          )}
        </section>
      )}
    </>
  );
};

const PostReviewPage = () => (
  <OwnerPage title="New posts">
    <WaitingPosts />
  </OwnerPage>
);

export default PostReviewPage;
