import PageHero from "../../components/layout/PageHero";
import SiteFooter from "../../components/layout/SiteFooter";
import ButtonLink from "../../components/ui/ButtonLink";
import CtaPanel from "../../components/ui/CtaPanel";
import Heading from "../../components/ui/Heading";
import { routes } from "../../content/site";
import { usePageTitle } from "../../hooks/usePageTitle";
import { useUser } from "../../hooks/useUser";
import Feed from "./Feed";
import "../../styles/community.css";

const HERO_COLORS = ["#FFF0BF", "#93D9DB", "#A9E3BC", "#FF9DBA", "#8CB4FF"];

const CommunityPage = () => {
  const user = useUser();
  usePageTitle("Community");

  return (
    <>
      <PageHero colors={HERO_COLORS} ink>
        <Heading as="h1" className="display">
          Everyone gets a page.
        </Heading>
        <p className="lead">Write an article or drop a thought. You don’t need a blog of your own. Use mine.</p>
        <div className="row community-hero__actions">
          <ButtonLink to={routes.communityWrite} icon="pen">
            Write
          </ButtonLink>
          {user?.isOwner && (
            <ButtonLink to={routes.communityReview} light>
              Review
            </ButtonLink>
          )}
        </div>
      </PageHero>
      <Feed />
      <CtaPanel to={routes.guestbook} color="#FFC3D3">
        Or just draw me something
      </CtaPanel>
      <SiteFooter />
    </>
  );
};

export default CommunityPage;
