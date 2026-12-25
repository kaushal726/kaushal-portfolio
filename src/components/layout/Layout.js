import { useEffect, useLayoutEffect, useRef } from "react";
import { Outlet, useLocation, useNavigationType } from "react-router-dom";
import { useReveal } from "../../hooks/useReveal";
import { endFreshLoad } from "../../lib/freshLoad";
import { glideToElement, jumpTo, startScroller } from "../../lib/scroller";
import Dock from "./Dock";

const savedPositions = new Map();

/** New pages open at the top (or at their #section); going back returns to where you were. */
const useScrollOnNavigation = () => {
  const { key, hash, pathname } = useLocation();
  const type = useNavigationType();
  const shownPath = useRef(null);

  useEffect(() => {
    window.history.scrollRestoration = "manual";
  }, []);

  useLayoutEffect(() => {
    const saved = type === "POP" ? savedPositions.get(key) : undefined;
    const isNewPage = shownPath.current !== pathname;
    shownPath.current = pathname;
    if (isNewPage || saved !== undefined) jumpTo(saved ?? 0);
    const section = saved === undefined && hash && document.getElementById(hash.slice(1));
    if (section) glideToElement(section);
    const remember = () => savedPositions.set(key, window.scrollY);
    window.addEventListener("scroll", remember, { passive: true });
    return () => window.removeEventListener("scroll", remember);
  }, [key, hash, pathname, type]);
};

const Layout = () => {
  const mainRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(endFreshLoad, []);
  useEffect(startScroller, []);
  useScrollOnNavigation();
  useReveal(mainRef, pathname);

  return (
    <>
      <main ref={mainRef} className="page">
        <Outlet />
      </main>
      <Dock />
    </>
  );
};

export default Layout;
