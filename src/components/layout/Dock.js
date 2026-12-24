import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { navigation, routes } from "../../content/site";
import { useMagnify } from "../../hooks/useMagnify";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { useOnDark } from "../../hooks/useOnDark";
import { PHONE } from "../../lib/media";
import Icon from "../ui/Icon";
import DockMenu from "./DockMenu";
import "../../styles/dock.css";

const barPages = navigation.filter(({ inMenu }) => !inMenu);
const menuPages = navigation.filter(({ inMenu }) => inMenu);
const MORE = { label: "More", icon: "grid" };
const MENU_ID = "dock-menu";

/** Keeps the light mark behind the open menu's button or else the current page, and slides it there when that changes. */
const useMark = (pathname, isMenuOpen) => {
  const barRef = useRef(null);

  const place = useCallback(() => {
    const bar = barRef.current;
    const current = bar.querySelector("[aria-expanded=true]") ?? bar.querySelector("[aria-current]");
    bar.style.setProperty("--mark-shown", current ? 1 : 0);
    if (!current) return;
    bar.style.setProperty("--mark-left", `${current.offsetLeft}px`);
    bar.style.setProperty("--mark-width", `${current.offsetWidth}px`);
    bar.style.setProperty("--mark-near", current.style.getPropertyValue("--near") || 0);
  }, []);

  useLayoutEffect(place, [place, pathname, isMenuOpen]);

  // The items change size between a phone and a larger screen.
  useEffect(() => {
    const observer = new ResizeObserver(place);
    observer.observe(barRef.current);
    return () => observer.disconnect();
  }, [place]);

  return { barRef, place };
};

/** The same bar in light colours, on top of the dark one. A circle uncovers it, so no icon ever has to fade from one colour to the other. */
const LightCoat = ({ pages, isCurrent }) => (
  <span className="dock__light" aria-hidden="true">
    <span className="dock__mark" />
    {pages.map(({ label, icon, to }) => (
      <span key={label} className={`dock__item ${isCurrent(to) ? "is-current" : ""}`}>
        <Icon name={icon} />
      </span>
    ))}
  </span>
);

const Dock = () => {
  const { pathname, key } = useLocation();
  const phone = useMediaQuery(PHONE);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setIsMenuOpen(false), []);
  const { barRef, place } = useMark(pathname, isMenuOpen);
  const magnify = useMagnify(barRef, place);
  const onDark = useOnDark(barRef);
  const look = isMenuOpen ? "dock--open" : onDark ? "dock--light" : "";
  const isMenuPage = menuPages.some(({ to }) => pathname.startsWith(to));
  const isCurrent = (to) => {
    if (!to) return isMenuPage;
    return to === routes.home ? pathname === to : pathname.startsWith(to);
  };

  useEffect(closeMenu, [closeMenu, key, phone]);

  return (
    <>
      {isMenuOpen && <div className="dock-scrim" onClick={closeMenu} />}
      <nav ref={barRef} className={`dock ${look}`} aria-label="Main" {...magnify}>
        <span className="dock__mark" />
        {(phone ? barPages : navigation).map(({ label, to, icon }) => (
          <NavLink key={to} className="dock__item" to={to} end={to === routes.home}>
            <Icon name={icon} />
            <span className="dock__name">{label}</span>
          </NavLink>
        ))}
        {phone && (
          <button
            type="button"
            className="dock__item"
            aria-expanded={isMenuOpen}
            aria-controls={MENU_ID}
            aria-current={isMenuPage || undefined}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Icon name={isMenuOpen ? "close" : "grid"} />
            <span className="dock__name">{isMenuOpen ? "Close" : "More"}</span>
          </button>
        )}
        <LightCoat pages={phone ? [...barPages, MORE] : navigation} isCurrent={isCurrent} />
        {phone && isMenuOpen && <DockMenu id={MENU_ID} onClose={closeMenu} />}
      </nav>
    </>
  );
};

export default Dock;
