import { NavLink } from "react-router-dom";
import { navigation, routes } from "../../content/site";
import { prefersReducedMotion } from "../../lib/media";
import Icon from "../ui/Icon";

const REACH = 110;
const GROWTH = 0.42;

const magnify = (event) => {
  if (event.pointerType === "touch" || prefersReducedMotion()) return;
  const dock = event.currentTarget;
  const { left } = dock.getBoundingClientRect();
  [...dock.children].forEach((item) => {
    const center = left + item.offsetLeft + item.offsetWidth / 2;
    const closeness = Math.max(0, 1 - Math.abs(event.clientX - center) / REACH);
    item.style.transform = `scale(${1 + closeness ** 2 * GROWTH})`;
  });
};

const settle = (event) =>
  [...event.currentTarget.children].forEach((item) => {
    item.style.transform = "";
  });

const Dock = () => (
  <nav className="dock" aria-label="Main" onPointerMove={magnify} onPointerLeave={settle}>
    {navigation.map(({ label, to, icon }) => (
      <NavLink key={to} className="dock__item" to={to} end={to === routes.home} aria-label={label}>
        <Icon name={icon} />
        <span aria-hidden="true">{label}</span>
      </NavLink>
    ))}
  </nav>
);

export default Dock;
