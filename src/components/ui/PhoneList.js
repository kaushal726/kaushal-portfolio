import { useState } from "react";
import { Link } from "react-router-dom";
import { PHONE } from "../../lib/media";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import BottomSheet from "./BottomSheet";
import Icon from "./Icon";
import "../../styles/phoneList.css";

const ICON_SIZE = { rows: 26, tiles: 32 };

const plainText = ({ text }) => <p>{text}</p>;

const Picture = ({ photo, Logo, icon, look }) => (
  <span className={`phone-list__picture ${photo ? "phone-list__picture--photo" : "phone-list__picture--icon"}`}>
    {photo && <img src={photo} alt="" loading="lazy" />}
    {Logo && <Logo className="icon" size={ICON_SIZE[look]} aria-hidden="true" />}
    {icon && <Icon name={icon} size={ICON_SIZE[look]} />}
  </span>
);

const rowIcon = ({ to, href, onSelect }) => {
  if (to) return "arrowRight";
  if (href) return "arrowOut";
  return onSelect ? "copy" : "plus";
};

const Entry = ({ item, look, onOpen }) => {
  const { title, note, to, href, onSelect } = item;
  const content = (
    <>
      <Picture {...item} look={look} />
      <span className="phone-list__text">
        <b>{title}</b>
        {note && <span>{note}</span>}
      </span>
      {look === "rows" && <Icon name={rowIcon(item)} />}
    </>
  );

  if (to) {
    return (
      <Link to={to}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer">
        {content}
      </a>
    );
  }
  return (
    <button type="button" aria-haspopup={onSelect ? undefined : "dialog"} onClick={onSelect ?? onOpen}>
      {content}
    </button>
  );
};

/**
 * Phones only; larger screens show `children` instead. Each item opens in a sheet, unless it has its own `to` (a page), `href` (another site) or `onSelect`. `look` is "rows" or "tiles" (two across). Past `limit`, the rest wait behind a button.
 */
const PhoneList = ({ items, look = "rows", limit = Infinity, renderSheet = plainText, children = null }) => {
  const phone = useMediaQuery(PHONE);
  const [open, setOpen] = useState(null);
  const [showAll, setShowAll] = useState(false);
  if (!phone) return children;

  const shown = showAll ? items : items.slice(0, limit);

  return (
    <>
      <ul className={`phone-list phone-list--${look}`}>
        {shown.map((item, index) => (
          <li key={index}>
            <Entry item={item} look={look} onOpen={() => setOpen(item)} />
          </li>
        ))}
      </ul>
      {shown.length < items.length && (
        <button type="button" className="phone-list__more" onClick={() => setShowAll(true)}>
          Show all {items.length}
          <Icon name="chevronDown" />
        </button>
      )}
      {open && (
        <BottomSheet title={open.title} onClose={() => setOpen(null)}>
          {renderSheet(open)}
        </BottomSheet>
      )}
    </>
  );
};

export default PhoneList;
