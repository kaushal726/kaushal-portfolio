import GradientField from "../ui/GradientField";
import TopBar from "./TopBar";

/** The top of a page: plain beige, or drifting `colors`. `ink` is true when the text on it is dark. */
const PageHero = ({ colors, ink = !colors, className = "", children }) => (
  <section
    className={`panel hero ${ink ? "hero--ink" : ""} ${className}`}
    style={colors && { background: colors[0] }}
  >
    {colors && <GradientField colors={colors} />}
    <TopBar ink={ink} />
    {children}
  </section>
);

export default PageHero;
