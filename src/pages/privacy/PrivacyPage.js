import PageHero from "../../components/layout/PageHero";
import SiteFooter from "../../components/layout/SiteFooter";
import Heading from "../../components/ui/Heading";
import RichText from "../../components/ui/RichText";
import { privacyText } from "../../content/privacy";
import { usePageTitle } from "../../hooks/usePageTitle";
import "../../styles/article.css";

const HERO_COLORS = ["#D8E8FF", "#A9DDE0", "#BDE7C8", "#FFE48A", "#8CB4FF"];

const PrivacyPage = () => {
  usePageTitle("Privacy");
  return (
    <>
      <PageHero colors={HERO_COLORS} ink className="hero--short">
        <Heading as="h1" className="title">
          What this site knows about you.
        </Heading>
      </PageHero>
      <article className="article-body">
        <RichText source={privacyText} />
      </article>
      <SiteFooter />
    </>
  );
};

export default PrivacyPage;
