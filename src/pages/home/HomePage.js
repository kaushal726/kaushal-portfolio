import { useRef } from "react";
import AboutMe from "./AboutMe";
import ArchitectureDrawer from "./ArchitectureDrawer";
import HomeFooter from "./HomeFooter";
import HomeHero from "./HomeHero";
import Introduction from "./Introduction";
import RightNow from "./RightNow";
import Road from "./Road";
import PhoneHome from "./phone/PhoneHome";
import { PHONE } from "../../lib/media";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { usePageTitle } from "../../hooks/usePageTitle";
import "../../styles/home.css";
import "../../styles/road.css";
import "../../styles/rightNow.css";
import "../../styles/aboutMe.css";
import "../../styles/ending.css";

const HomePage = () => {
  const introductionRef = useRef(null);
  const phone = useMediaQuery(PHONE);
  usePageTitle();

  return (
    <>
      <HomeHero nextRef={introductionRef} />
      <div className="home-sheet">
        {phone ? (
          <PhoneHome ref={introductionRef} />
        ) : (
          <>
            <Introduction ref={introductionRef} />
            <AboutMe />
            <ArchitectureDrawer />
            <Road />
            <RightNow />
          </>
        )}
        <HomeFooter />
      </div>
    </>
  );
};

export default HomePage;
