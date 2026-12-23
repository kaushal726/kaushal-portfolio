import { useCallback, useEffect, useState } from "react";
import { useUser } from "../../hooks/useUser";
import { setLike } from "../../lib/community";
import Icon from "../../components/ui/Icon";
import SignInSheet from "../../components/ui/SignInSheet";

/** Shows the like at once and takes it back if it could not be saved. */
const LikeButton = ({ post }) => {
  const [like, showLike] = useState({ liked: post.liked, likes: post.likes });
  const [askSignIn, setAskSignIn] = useState(false);
  const user = useUser();
  const closeSignIn = useCallback(() => setAskSignIn(false), []);

  useEffect(() => {
    showLike({ liked: post.liked, likes: post.likes });
  }, [post.liked, post.likes]);

  const toggle = async () => {
    if (!user) {
      setAskSignIn(true);
      return;
    }
    const liked = !like.liked;
    showLike({ liked, likes: like.likes + (liked ? 1 : -1) });
    try {
      await setLike(post.id, liked);
    } catch {
      showLike(like);
    }
  };

  return (
    <>
      <button
        type="button"
        className="like"
        aria-pressed={like.liked}
        aria-label={`Like, ${like.likes} so far`}
        onClick={toggle}
      >
        <Icon name="heart" />
        {like.likes > 0 && like.likes}
      </button>
      {askSignIn && <SignInSheet title="Sign in to like this" onClose={closeSignIn} />}
    </>
  );
};

export default LikeButton;
