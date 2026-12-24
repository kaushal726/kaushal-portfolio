import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ButtonLink from "../../components/ui/ButtonLink";
import ConfirmButton from "../../components/ui/ConfirmButton";
import { editPath, routes } from "../../content/site";
import { useUser } from "../../hooks/useUser";
import { removePost } from "../../lib/community";
import LikeButton from "./LikeButton";

const COPIED_FOR = 2200;

const PostActions = ({ post }) => {
  const user = useUser();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), COPIED_FOR);
    } catch {
      setError("The link couldn’t be copied. It’s in the address bar.");
    }
  };

  const remove = async () => {
    try {
      await removePost(post.id);
      navigate(routes.community, { replace: true });
    } catch {
      setError("That didn’t work. Try again.");
    }
  };

  return (
    <div className="post-actions">
      <div className="row">
        {post.status === "live" && (
          <>
            {post.likes !== undefined && <LikeButton post={post} />}
            <button type="button" className="pill" onClick={copyLink} aria-live="polite">
              {copied ? "Link copied" : "Copy link"}
            </button>
          </>
        )}
        {post.mine && (
          <ButtonLink to={editPath(post.id)} light>
            Edit
          </ButtonLink>
        )}
        {(post.mine || user?.isOwner) && (
          <ConfirmButton question="Delete for good?" onConfirm={remove}>
            Delete
          </ConfirmButton>
        )}
      </div>
      <p className="form-error" role="alert">
        {error}
      </p>
    </div>
  );
};

export default PostActions;
