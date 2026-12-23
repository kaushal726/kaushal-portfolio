import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { links, navigation, routes } from "../../content/site";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { PHONE } from "../../lib/media";
import BottomSheet from "../ui/BottomSheet";
import Icon from "../ui/Icon";
import PhoneList from "../ui/PhoneList";
import "../../styles/dock.css";

const barPages = navigation.filter(({ inMenu }) => !inMenu);
const menuPages = navigation.filter(({ inMenu }) => inMenu);

const menuItems = [
  ...menuPages.map(({ label, to, icon }) => ({ title: label, to, icon })),
  { title: "Resume", href: links.resume, icon: "arrowOut" },
];

/** Keeps the light mark behind whichever item is current, and slides it there when that changes. */
const useMark = (pathname) => {
  const barRef = useRef(null);

  const place = useCallback(() => {
    const bar = barRef.current;
    const current = bar.querySelector("[aria-current]");
    bar.style.setProperty("--mark-shown", current ? 1 : 0);
    if (!current) return;
    bar.style.setProperty("--mark-left", `${current.offsetLeft}px`);
    bar.style.setProperty("--mark-width", `${current.offsetWidth}px`);
  }, []);

  useLayoutEffect(place, [place, pathname]);

  // The items change size when the fonts arrive, and between a phone and a larger screen.
  useEffect(() => {
    const observer = new ResizeObserver(place);
    observer.observe(barRef.current);
    return () => observer.disconnect();
  }, [place]);

  return barRef;
};

const Dock = () => {
  const { pathname, key } = useLocation();
  const phone = useMediaQuery(PHONE);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setIsMenuOpen(false), []);
  const barRef = useMark(pathname);
  const isMenuPage = menuPages.some(({ to }) => pathname.startsWith(to));

  useEffect(closeMenu, [closeMenu, key]);

  return (
    <nav ref={barRef} className="dock" aria-label="Main">
      <span className="dock__mark" />
      {(phone ? barPages : navigation).map(({ label, to, icon }) => (
        <NavLink key={to} className="dock__item" to={to} end={to === routes.home}>
          <Icon name={icon} />
          {label}
        </NavLink>
      ))}
      {phone && (
        <button
          type="button"
          className="dock__item"
          aria-haspopup="dialog"
          aria-current={isMenuPage || undefined}
          onClick={() => setIsMenuOpen(true)}
        >
          <Icon name="grid" />
          More
        </button>
      )}
      {isMenuOpen && (
        <BottomSheet title="More" onClose={closeMenu}>
          <PhoneList items={menuItems} look="tiles" />
        </BottomSheet>
      )}
    </nav>
  );
};

export default Dock;
