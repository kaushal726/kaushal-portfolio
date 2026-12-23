import { useEffect } from "react";
import { Link } from "react-router-dom";
import signature from "../../assets/signature.svg";
import { links, routes } from "../../content/site";
import { NotesArt, ResumeArt } from "../illustrations/menu";
import Icon from "../ui/Icon";
import "../../styles/dockMenu.css";

/** The pages behind "More" on a phone. Opens right above the bar, which stays in reach. */
const DockMenu = ({ id, onClose }) => {
  useEffect(() => {
    const page = document.documentElement;
    const closeOnEscape = (event) => event.key === "Escape" && onClose();
    page.classList.add("has-sheet");
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      page.classList.remove("has-sheet");
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [onClose]);

  return (
    <ul id={id} className="dock-menu">
      <li className="dock-menu__about">
        <Link to={routes.about} onClick={onClose}>
          <b>About me</b>
          <img src={signature} alt="" />
        </Link>
      </li>
      <li className="dock-menu__guestbook">
        <Link to={routes.guestbook} onClick={onClose}>
          <NotesArt />
          <b>Guestbook</b>
        </Link>
      </li>
      <li className="dock-menu__resume">
        <a href={links.resume} target="_blank" rel="noreferrer" onClick={onClose}>
          <ResumeArt />
          <b>Resume</b>
        </a>
      </li>
      <li className="dock-menu__search">
        <Link to={routes.search} onClick={onClose}>
          <Icon name="search" />
          <b>Search</b>
        </Link>
      </li>
    </ul>
  );
};

export default DockMenu;
