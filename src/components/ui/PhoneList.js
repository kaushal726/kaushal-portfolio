import { useState } from "react";
import { Link } from "react-router-dom";
import { PHONE } from "../../lib/media";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import BottomSheet from "./BottomSheet";
import Icon from "./Icon";
import "../../styles/phoneList.css";

const TILE_COLORS = ["#FFC933", "#5FC4C9", "#FF9DB8", "#8CBBFF", "#8FDDAE", "#B9A6FF"];
const ICON_SIZE = { rows: 26, tiles: 32 };

const plainText = ({ text }) => <p>{text}</p>;

const Picture = ({ Art, Logo, icon, look }) => (
  <span className={`phone-list__picture ${Art ? "" : "phone-list__picture--icon"}`}>
    {Art && <Art />}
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
  const { title, note, to, href, onSelect, color } = item;
  const style = { "--color": color };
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
      <Link to={to} style={style}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" style={style}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" aria-haspopup={onSelect ? undefined : "dialog"} style={style} onClick={onSelect ?? onOpen}>
      {content}
    </button>
  );
};

/**
 * Phones only; larger screens show `children` instead. Each item opens in a sheet of its own colour,
 * unless it has its own `to` (a page), `href` (another site) or `onSelect`. `look` is "rows" or "tiles" (two across). Past `limit`, the rest wait behind a button.
 */
const PhoneList = ({ items, look = "rows", limit = Infinity, renderSheet = plainText, children = null }) => {
  const phone = useMediaQuery(PHONE);
  const [open, setOpen] = useState(null);
  const [showAll, setShowAll] = useState(false);
  if (!phone) return children;

  const entries = items.map((item, index) => ({ color: TILE_COLORS[index % TILE_COLORS.length], ...item }));

  const shown = showAll ? entries : entries.slice(0, limit);

  return (
    <>
      <ul className={`phone-list phone-list--${look}`}>
        {shown.map((item, index) => (
          <li key={index}>
            <Entry item={item} look={look} onOpen={() => setOpen(item)} />
          </li>
        ))}
      </ul>
      {shown.length < entries.length && (
        <button type="button" className="phone-list__more" onClick={() => setShowAll(true)}>
          Show all {entries.length}
          <Icon name="chevronDown" />
        </button>
      )}
      {open && (
        <BottomSheet title={open.title} tint={open.color} onClose={() => setOpen(null)}>
          {renderSheet(open)}
        </BottomSheet>
      )}
    </>
  );
};

export default PhoneList;
