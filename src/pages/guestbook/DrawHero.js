import { useState } from "react";
import Doodles from "../../components/illustrations/Doodles";
import PageHero from "../../components/layout/PageHero";
import Heading from "../../components/ui/Heading";
import Icon from "../../components/ui/Icon";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { PHONE_OR_TOUCH } from "../../lib/media";
import LivingDrawings from "./LivingDrawings";
import "../../styles/drawHero.css";

const DEMO_ON_WALL = { x: 0.64, y: 0.47, size: 190 }; // parts of the width and height, and px
const DEMO_ON_PAPER = { x: 0.36, y: 0.54, size: 120 };

/** The top of the Guestbook. With a mouse all of it is there to draw on; for a finger there is a sheet of paper. */
const DrawHero = ({ onWrite }) => {
  const onPaper = useMediaQuery(PHONE_OR_TOUCH);
  const [drawn, setDrawn] = useState(null);

  return (
    <PageHero className={`draw-hero ${onPaper ? "draw-hero--paper" : ""}`}>
      <Doodles />
      {!onPaper && <LivingDrawings demo={DEMO_ON_WALL} className="living--wall" onBorn={setDrawn} />}
      <div className="draw-hero__say">
        <Heading as="h1" className="display">
          Draw me something.
        </Heading>
        <p className="lead">
          {onPaper ? "Use your finger, it wakes up." : "Anything, right here on the pink. It wakes up."}
          <br />
          No sign in needed.
        </p>
      </div>
      {onPaper && <LivingDrawings demo={DEMO_ON_PAPER} className="living--paper" onBorn={setDrawn} />}
      <button type="button" className="button draw-hero__send" onClick={() => onWrite(drawn)}>
        {drawn ? "Put it on my wall" : "Leave a note"}
        <Icon name="arrowDown" size={18} />
      </button>
    </PageHero>
  );
};

export default DrawHero;
