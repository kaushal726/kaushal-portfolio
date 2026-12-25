import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { navigation, routes } from "../../content/site";
import { useMagnify } from "../../hooks/useMagnify";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { useUser } from "../../hooks/useUser";
import { PHONE } from "../../lib/media";
import AccountSheet from "../ui/AccountSheet";
import Avatar from "../ui/Avatar";
import Icon from "../ui/Icon";
import SignInSheet from "../ui/SignInSheet";
import DockMenu from "./DockMenu";
import "../../styles/dock.css";

const barPages = navigation.filter(({ inMenu }) => !inMenu);
const menuPages = navigation.filter(({ inMenu }) => inMenu);
const MENU_ID = "dock-menu";
const SIGN_IN = "sign-in";
const ACCOUNT = "account";

/** Keeps the dot under the open menu's button or else the current page, and slides it there when that changes. */
const useDot = (pathname, isMenuOpen) => {
  const barRef = useRef(null);

  const place = useCallback(() => {
    const bar = barRef.current;
    const current = bar.querySelector("[aria-expanded=true]") ?? bar.querySelector("[aria-current]");
    bar.style.setProperty("--dot-shown", current ? 1 : 0);
    if (current) bar.style.setProperty("--dot-at", `${current.offsetLeft + current.offsetWidth / 2}px`);
  }, []);

  useLayoutEffect(place, [place, pathname, isMenuOpen]);

  // The items change size between a phone and a larger screen.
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
  const user = useUser();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openSheet, setOpenSheet] = useState(null); // SIGN_IN, ACCOUNT or null
  const closeMenu = useCallback(() => setIsMenuOpen(false), []);
  const closeSheet = useCallback(() => setOpenSheet(null), []);
  const barRef = useDot(pathname, isMenuOpen);
  const magnify = useMagnify(barRef);
  const isMenuPage = menuPages.some(({ to }) => pathname.startsWith(to));

  useEffect(closeMenu, [closeMenu, key, phone]);

  const openAccount = () => {
    closeMenu();
    setOpenSheet(user ? ACCOUNT : SIGN_IN);
  };

  return (
    <>
      {isMenuOpen && <div className="dock-scrim" onClick={closeMenu} />}
      <nav ref={barRef} className="dock" aria-label="Main" {...magnify}>
        <span className="dock__dot" />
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
        <button type="button" className="dock__item dock__item--me" aria-haspopup="dialog" onClick={openAccount}>
          {user ? <Avatar {...user} /> : <Icon name="person" />}
          <span className="dock__name">{user ? user.name : "Sign in"}</span>
        </button>
        {phone && isMenuOpen && <DockMenu id={MENU_ID} onClose={closeMenu} />}
      </nav>
      {openSheet === SIGN_IN && <SignInSheet title="Sign in" onClose={closeSheet} />}
      {openSheet === ACCOUNT && user && <AccountSheet user={user} onClose={closeSheet} />}
    </>
  );
};

export default Dock;
