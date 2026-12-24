import { useRef } from "react";
import PageFriends from "../../components/illustrations/PageFriends";
import PageHero from "../../components/layout/PageHero";
import ButtonLink from "../../components/ui/ButtonLink";
import Heading from "../../components/ui/Heading";
import WideOnly from "../../components/ui/WideOnly";
import { routes } from "../../content/site";
import { useUser } from "../../hooks/useUser";
import { turnEyes } from "../../lib/look";
import StartSheet from "./StartSheet";
import "../../styles/welcome.css";

/** Turns the three pages' eyes to the mouse. While someone writes, CSS turns them to the paper. */
const useEyes = () => {
  const deskRef = useRef(null);
  const onPointerMove = ({ pointerType, clientX, clientY }) => {
    if (pointerType !== "mouse") return;
    const { left, top, width } = deskRef.current.getBoundingClientRect();
    turnEyes(deskRef.current, { x: left + width / 2, y: top + 60 }, { x: clientX, y: clientY });
  };
  return { deskRef, onPointerMove };
};

/** The top of Community: a page to write on, and three others looking on. */
const Welcome = () => {
  const user = useUser();
  const { deskRef, onPointerMove } = useEyes();

  return (
    <div onPointerMove={onPointerMove}>
      <PageHero className="welcome">
        <div className="welcome__say">
          <Heading as="h1" className="display">
            Everyone gets a page.
          </Heading>
          <p className="lead">Write an article or drop a thought. You don’t need a blog of your own. Use mine.</p>
          <div className="row">
            <WideOnly>
              <ButtonLink to={routes.communityWrite} icon="pen">
                Write an article
              </ButtonLink>
            </WideOnly>
            {user?.isOwner && (
              <ButtonLink to={routes.communityReview} light>
                Review
              </ButtonLink>
            )}
          </div>
        </div>
        <div ref={deskRef} className="welcome__desk">
          <PageFriends />
          <StartSheet />
        </div>
      </PageHero>
    </div>
  );
};

export default Welcome;
