import { useState } from "react";
import ButtonLink from "../../components/ui/ButtonLink";
import MoreButton from "../../components/ui/MoreButton";
import Notice from "../../components/ui/Notice";
import ToggleGroup from "../../components/ui/ToggleGroup";
import { ARTICLE, POST } from "../../content/community";
import { withFirstPosts } from "../../content/firstPosts";
import { routes } from "../../content/site";
import { useFeed } from "../../hooks/useFeed";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { useUser } from "../../hooks/useUser";
import { PHONE } from "../../lib/media";
import Account from "./Account";
import PostCard from "./PostCard";

const EVERYTHING = "All";
const YOURS = "Yours";
const kinds = { [EVERYTHING]: "", Articles: ARTICLE, Posts: POST, [YOURS]: "mine" };

/** Deals the posts into columns from left to right, so the newest ones stay at the top. */
const inColumns = (posts, count) =>
  Array.from({ length: count }, (_, column) => posts.filter((_post, index) => index % count === column));

const Loading = ({ columns }) => (
  <div className="feed__columns" role="status" aria-label="Loading the posts">
    {columns.map((_, index) => (
      <div key={index} className="post-card post-card--loading" />
    ))}
  </div>
);

const Feed = () => {
  const user = useUser();
  const [picked, setPicked] = useState(EVERYTHING);
  const phone = useMediaQuery(PHONE);
  const options = Object.keys(kinds).filter((option) => user || option !== YOURS);
  const tab = options.includes(picked) ? picked : EVERYTHING;
  const { status, posts: written, next, retry, loadMore } = useFeed(kinds[tab], Boolean(user));
  const isPadded = status === "ready" && !next && tab !== YOURS;
  const posts = isPadded ? withFirstPosts(written, kinds[tab]) : written;
  const columns = inColumns(posts, phone ? 1 : 2);

  return (
    <section className="panel feed" aria-label="Posts">
      <div className="feed__top">
        <Account />
        <ToggleGroup label="Show" options={options} value={tab} onChange={setPicked} />
      </div>
      {status === "loading" && <Loading columns={columns} />}
      {status === "error" && (
        <Notice text="The posts didn’t load.">
          <button type="button" className="button" onClick={retry}>
            Try again
          </button>
        </Notice>
      )}
      {status === "ready" && !posts.length && (
        <Notice text="You haven’t written anything yet.">
          <ButtonLink to={routes.communityWrite} icon="pen">
            Write
          </ButtonLink>
        </Notice>
      )}
      <div className="feed__columns">
        {columns.map((column, index) => (
          <div key={index} className="feed__column">
            {column.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ))}
      </div>
      {next && (
        <MoreButton status={status} onClick={loadMore}>
          More posts
        </MoreButton>
      )}
    </section>
  );
};

export default Feed;
