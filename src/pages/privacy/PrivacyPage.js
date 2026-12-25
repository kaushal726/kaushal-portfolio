import PageHero from "../../components/layout/PageHero";
import SiteFooter from "../../components/layout/SiteFooter";
import ButtonLink from "../../components/ui/ButtonLink";
import Heading from "../../components/ui/Heading";
import Icon from "../../components/ui/Icon";
import RichText from "../../components/ui/RichText";
import { deletion, privacyIntro, privacyTopics } from "../../content/privacy";
import { mailto } from "../../content/site";
import { usePageTitle } from "../../hooks/usePageTitle";
import OnThisDevice from "./OnThisDevice";
import "../../styles/article.css";
import "../../styles/privacy.css";

const PrivacyPage = () => {
  usePageTitle("Privacy");

  return (
    <>
      <PageHero className="hero--short privacy-hero">
        <div className="privacy-hero__row">
          <div>
            <Heading as="h1" className="display">
              What this site knows about you.
            </Heading>
            <p className="lead">{privacyIntro}</p>
          </div>
          <OnThisDevice />
        </div>
      </PageHero>
      <section className="panel panel--butter privacy" aria-label="What happens to your data">
        {privacyTopics.map(({ title, icon, tint, text }) => (
          <article key={title} className="topic" data-reveal>
            <span className="topic__icon" style={{ background: tint }}>
              <Icon name={icon} size={24} />
            </span>
            <h2>{title}</h2>
            <RichText source={text} />
          </article>
        ))}
      </section>
      <section className="panel panel--dark privacy-end">
        <Heading>{deletion.title}</Heading>
        <RichText source={deletion.text} />
        <ButtonLink href={mailto} icon="arrowRight" light>
          Write to me
        </ButtonLink>
      </section>
      <SiteFooter />
    </>
  );
};

export default PrivacyPage;
