import { useSearchParams } from "react-router-dom";
import PageHero from "../../../components/layout/PageHero";
import SiteFooter from "../../../components/layout/SiteFooter";
import ButtonLink from "../../../components/ui/ButtonLink";
import Heading from "../../../components/ui/Heading";
import Notice from "../../../components/ui/Notice";
import { routes } from "../../../content/site";
import { usePageTitle } from "../../../hooks/usePageTitle";
import { usePost } from "../../../hooks/usePost";
import { readDraft } from "../../../lib/draft";
import Writer from "./Writer";
import "../../../styles/article.css";
import "../../../styles/write.css";

const HERO_COLORS = ["#FFE48A", "#FFD65C", "#A9DDE0", "#FFF0BF", "#FFC3D3"];

/** Loads one's own post before it can be changed. */
const EditWriter = ({ id }) => {
  const { status, post, retry } = usePost(id);
  if (post?.mine) return <Writer key={id} initial={post} postId={id} />;
  return (
    <section className="panel" style={{ "--tint": "#F4F3F6" }}>
      {status === "loading" && <div className="write__loading" role="status" aria-label="Loading your post" />}
      {status === "error" && (
        <Notice text="Your post didn’t load.">
          <button type="button" className="button" onClick={retry}>
            Try again
          </button>
        </Notice>
      )}
      {(status === "missing" || post) && (
        <Notice text="Only the person who wrote this can change it.">
          <ButtonLink to={routes.community}>Back to Community</ButtonLink>
        </Notice>
      )}
    </section>
  );
};

const WritePage = () => {
  const [params] = useSearchParams();
  const editId = params.get("edit");
  const title = editId ? "Fix it up." : "Write something.";
  usePageTitle(editId ? "Edit" : "Write");

  return (
    <>
      <PageHero colors={HERO_COLORS} ink className="hero--short">
        <Heading as="h1" className="title">
          {title}
        </Heading>
      </PageHero>
      {editId ? <EditWriter id={editId} /> : <Writer key="new" initial={readDraft()} />}
      <SiteFooter />
    </>
  );
};

export default WritePage;
