import GradientField from "../ui/GradientField";
import TopBar from "./TopBar";

/** The coloured top of a page. `ink` is true when the text on it is dark. */
const PageHero = ({ colors, ink = false, className = "", children }) => (
  <section
    className={`panel hero ${ink ? "hero--ink" : ""} ${className}`}
    style={{ background: colors[0] }}
  >
    <GradientField colors={colors} />
    <TopBar ink={ink} />
    {children}
  </section>
);

export default PageHero;
