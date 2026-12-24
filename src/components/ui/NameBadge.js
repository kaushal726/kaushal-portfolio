import "../../styles/nameBadge.css";

/** An empty name badge on a ribbon, waiting for whoever signs in. */
const NameBadge = () => (
  <div className="name-badge" aria-hidden="true">
    <div className="name-badge__card">
      <svg viewBox="0 0 64 64">
        <circle cx="32" cy="32" r="32" fill="#ffd23f" />
        <circle cx="32" cy="26" r="11" fill="#14141a" />
        <path d="M11 56c3-13 11-18 21-18s18 5 21 18a32 32 0 0 1-42 0z" fill="#14141a" />
      </svg>
      <b>Your name</b>
      <span>goes here</span>
    </div>
  </div>
);

export default NameBadge;
