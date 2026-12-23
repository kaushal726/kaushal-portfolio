import { useEffect, useRef, useState } from "react";
import { CAN_PIN, REDUCED_MOTION } from "../../lib/media";
import { glideTo, onScroll } from "../../lib/scroller";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import Heading from "../../components/ui/Heading";
import AboutMeStage from "./AboutMeStage";
import { aboutMeSteps as steps } from "./aboutMeSteps";

const STEP_SECONDS = 6;
const INTO_STEP = 0.12; // where in a step a click lands, so its text is already open

/** Large screens: the section pins and scrolling walks through the steps. */
const usePinnedSteps = (pinned, sectionRef, barRefs, setActive) => {
  useEffect(() => {
    if (!pinned) return undefined;
    const bars = barRefs.current;
    const stop = onScroll((_, viewport) => {
      const { top, height } = sectionRef.current.getBoundingClientRect();
      const position = Math.min(0.9999, Math.max(0, -top / (height - viewport))) * steps.length;
      const current = Math.floor(position);
      setActive(current);
      bars.forEach((bar, index) => {
        bar.style.transform = `scaleX(${index === current ? position - current : 0})`;
      });
    });
    return () => {
      stop();
      bars.forEach((bar) => {
        bar.style.transform = "";
      });
    };
  }, [pinned, sectionRef, barRefs, setActive]);
};

/** Everywhere else: steps move on by themselves while in view, until someone picks one. */
const useAutoSteps = (enabled, sectionRef, setActive) => {
  useEffect(() => {
    if (!enabled) return undefined;
    let timer = 0;
    const observer = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (entry.isIntersecting) {
        timer = setInterval(() => setActive((step) => (step + 1) % steps.length), STEP_SECONDS * 1000);
      }
    });
    observer.observe(sectionRef.current);
    return () => {
      clearInterval(timer);
      observer.disconnect();
    };
  }, [enabled, sectionRef, setActive]);
};

const AboutMe = () => {
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState(false);
  const sectionRef = useRef(null);
  const barRefs = useRef([]);
  const pinned = useMediaQuery(CAN_PIN);
  const still = useMediaQuery(REDUCED_MOTION);
  const auto = !pinned && !picked && !still;

  usePinnedSteps(pinned, sectionRef, barRefs, setActive);
  useAutoSteps(auto, sectionRef, setActive);

  const open = (index) => {
    if (!pinned) {
      setPicked(true);
      setActive(index);
      return;
    }
    const { top, height } = sectionRef.current.getBoundingClientRect();
    glideTo(top + window.scrollY + ((index + INTO_STEP) / steps.length) * (height - window.innerHeight));
  };

  return (
    <section
      ref={sectionRef}
      id="about-me"
      className={`panel me ${auto ? "me--auto" : ""}`}
      style={{ "--step-time": `${STEP_SECONDS}s` }}
    >
      {steps.map((step, index) => (
        <div
          key={step.title}
          className="me__backdrop"
          aria-hidden="true"
          style={{ background: step.background, opacity: index === active ? 1 : 0 }}
        />
      ))}
      <div className="me__pin">
        <Heading>A little about me</Heading>
        <div className="me__columns">
          <div>
            <p className="me__lead">
              What I’m learning, what I share, and how I work.
            </p>
            {steps.map((step, index) => (
              <div key={step.title} className={`me__step ${index === active ? "me__step--on" : ""}`}>
                <button type="button" aria-expanded={index === active} onClick={() => open(index)}>
                  {step.title}
                  <span className="me__plus" aria-hidden="true" />
                </button>
                <div className="me__text">
                  <p>{step.text}</p>
                </div>
                <span
                  ref={(bar) => {
                    if (bar) barRefs.current[index] = bar;
                  }}
                  className="me__bar"
                  aria-hidden="true"
                />
              </div>
            ))}
          </div>
          <AboutMeStage steps={steps} active={active} />
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
