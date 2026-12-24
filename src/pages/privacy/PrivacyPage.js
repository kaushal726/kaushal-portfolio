import PageHero from "../../components/layout/PageHero";
import SiteFooter from "../../components/layout/SiteFooter";
import Heading from "../../components/ui/Heading";
import RichText from "../../components/ui/RichText";
import { privacyText } from "../../content/privacy";
import { usePageTitle } from "../../hooks/usePageTitle";
import "../../styles/article.css";

const PrivacyPage = () => {
  usePageTitle("Privacy");
  return (
    <>
      <PageHero className="hero--short">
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
