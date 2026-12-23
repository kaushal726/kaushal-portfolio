import { useParams } from "react-router-dom";
import PageHero from "../../components/layout/PageHero";
import SiteFooter from "../../components/layout/SiteFooter";
import TopBar from "../../components/layout/TopBar";
import Cover, { isInkCover } from "../../components/illustrations/Cover";
import ButtonLink from "../../components/ui/ButtonLink";
import CtaPanel from "../../components/ui/CtaPanel";
import Notice from "../../components/ui/Notice";
import { ARTICLE } from "../../content/community";
import { routes } from "../../content/site";
import { usePageTitle } from "../../hooks/usePageTitle";
import { usePost } from "../../hooks/usePost";
import Byline from "./Byline";
import PostActions from "./PostActions";
import RichText from "../../components/ui/RichText";
import "../../styles/community.css";
import "../../styles/article.css";

const POST_COLORS = ["#D8E8FF", "#A9DDE0", "#FFE48A", "#FFC3D3", "#BDE7C8"];
const TITLE_FROM_POST = 40; // letters of a short post that name its browser tab

const STATUS_NOTES = {
  waiting: "Only you can see this until Kaushal has read it.",
  declined: "This one wasn’t published. You can edit it and send it again.",
};

const Article = ({ post }) => (
  <>
    <header className="article-top">
      <Cover name={post.cover} />
      <TopBar ink={isInkCover(post.cover)} />
      <div className="article-top__card">
        <h1>{post.title}</h1>
        <Byline post={post} />
      </div>
    </header>
    <article className="article-body">
      {STATUS_NOTES[post.status] && <p className="article-note">{STATUS_NOTES[post.status]}</p>}
      <RichText source={post.body} />
      <PostActions post={post} />
    </article>
  </>
);

const ShortPost = ({ post }) => (
  <PageHero colors={POST_COLORS} ink className="short-post">
    <h1>{post.body}</h1>
    <Byline post={post} />
    {STATUS_NOTES[post.status] && <p className="article-note">{STATUS_NOTES[post.status]}</p>}
    <PostActions post={post} />
  </PageHero>
);

const PostPage = () => {
  const { id } = useParams();
  const { status, post, retry } = usePost(id);
  usePageTitle(post?.title || post?.body.slice(0, TITLE_FROM_POST) || "Community");

  if (!post) {
    return (
      <>
        <PageHero colors={POST_COLORS} ink className="short-post">
          {status === "loading" && <div className="short-post__loading" role="status" aria-label="Loading the post" />}
          {status === "missing" && (
            <Notice text="This page isn’t here. It may have been taken down.">
              <ButtonLink to={routes.community}>See what else is here</ButtonLink>
            </Notice>
          )}
          {status === "error" && (
            <Notice text="This page didn’t load.">
              <button type="button" className="button" onClick={retry}>
                Try again
              </button>
            </Notice>
          )}
        </PageHero>
        <SiteFooter />
      </>
    );
  }
  return (
    <>
      {post.kind === ARTICLE ? <Article post={post} /> : <ShortPost post={post} />}
      <CtaPanel to={routes.community} color="#BDE7C8">
        Read something else
      </CtaPanel>
      <SiteFooter />
    </>
  );
};

export default PostPage;
