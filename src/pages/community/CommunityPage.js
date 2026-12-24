import SiteFooter from "../../components/layout/SiteFooter";
import CtaPanel from "../../components/ui/CtaPanel";
import { routes } from "../../content/site";
import { usePageTitle } from "../../hooks/usePageTitle";
import Feed from "./Feed";
import Welcome from "./Welcome";
import "../../styles/community.css";

const CommunityPage = () => {
  usePageTitle("Community");

  return (
    <>
      <Welcome />
      <Feed />
      <CtaPanel to={routes.guestbook} wash="blush">
        Or just draw me something
      </CtaPanel>
      <SiteFooter />
    </>
  );
};

export default CommunityPage;
