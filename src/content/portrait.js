import at320 from "../assets/portrait/320.webp";
import at500 from "../assets/portrait/500.webp";
import at640 from "../assets/portrait/640.webp";
import at1000 from "../assets/portrait/1000.webp";
import at1500 from "../assets/portrait/1500.webp";
import { routes } from "./site";

export const portrait = at640;

// Each file is made and sharpened for its own width: a browser that shrinks one big file leaves rough edges.
export const portraitFiles = `${at320} 320w, ${at500} 500w, ${at640} 640w, ${at1000} 1000w, ${at1500} 1500w`;

// How wide he is near the top of these pages. public/index.html asks for his photo with these before the site's code arrives.
export const portraitSizes = {
  [routes.home]: "(max-width: 440px) 80vw, (max-width: 760px) 360px, 320px",
  [routes.about]: "(max-width: 760px) 320px, (max-width: 1200px) 36vw, 500px",
};
