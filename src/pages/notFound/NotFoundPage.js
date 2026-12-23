import { useState } from "react";
import PageHero from "../../components/layout/PageHero";
import ButtonLink from "../../components/ui/ButtonLink";
import Heading from "../../components/ui/Heading";
import { routes } from "../../content/site";
import { usePageTitle } from "../../hooks/usePageTitle";
import "../../styles/notFound.css";

const HERO_COLORS = ["#0F6B45", "#1F9A63", "#063B26", "#FFC933", "#0B5436"];

const stumps = [
  { x: 170, lean: -24 },
  { x: 290, lean: 7 },
  { x: 410, lean: 28 },
];
const bails = [
  { x: 190, slide: -90, spin: -160 },
  { x: 326, slide: 120, spin: 210 },
];

const Stump = ({ x, lean }) => (
  <g className="stump" style={{ "--lean": `${lean}deg`, "--slide": `${lean * 3}px`, transformOrigin: `${x + 30}px 520px` }}>
    <rect x={x} y="150" width="60" height="380" rx="26" fill="#FFF3D6" />
    <rect x={x} y="196" width="60" height="16" fill="#E9CF96" />
    <path d={`M${x + 30} 530l-12 34h24z`} fill="#E9CF96" />
  </g>
);

const Bail = ({ x, slide, spin }) => (
  <rect
    className="bail"
    style={{ "--slide": `${slide}px`, "--spin": `${spin}deg`, transformOrigin: `${x + 62}px 140px` }}
    x={x}
    y="130"
    width="124"
    height="20"
    rx="10"
    fill="#FFC933"
  />
);

const BrokenWicket = () => (
  <svg className="wicket" viewBox="0 0 640 600" aria-hidden="true">
    <ellipse cx="320" cy="566" rx="280" ry="22" fill="#063B26" opacity=".5" />
    {stumps.map((stump) => (
      <Stump key={stump.x} {...stump} />
    ))}
    {bails.map((bail) => (
      <Bail key={bail.x} {...bail} />
    ))}
    <g className="ball">
      <circle cx="352" cy="330" r="44" fill="#C21F2E" />
      <path
        d="M330 296c16 22 16 46 0 68M372 296c-16 22-16 46 0 68"
        stroke="#fff"
        strokeWidth="5"
        fill="none"
        strokeDasharray="6 7"
      />
    </g>
  </svg>
);

const NotFoundPage = () => {
  const [ball, setBall] = useState(0);
  usePageTitle("Page not found");

  return (
    <PageHero colors={HERO_COLORS} className="lost-hero">
      <div className="lost">
        <div>
          <Heading as="h1" className="display">
            Clean bowled.
          </Heading>
          <p className="lead">There’s no page at this address. It may have moved, or it never made the team.</p>
          <div className="row lost__actions">
            <ButtonLink to={routes.home} light>
              Back to home
            </ButtonLink>
            <ButtonLink to={routes.search}>Search the site</ButtonLink>
            <button type="button" className="button" onClick={() => setBall(ball + 1)}>
              Bowl again
            </button>
          </div>
        </div>
        <BrokenWicket key={ball} />
      </div>
    </PageHero>
  );
};

export default NotFoundPage;
