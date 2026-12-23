import { useState } from "react";

/** Someone's Google picture, or the first letter of their name. */
const Avatar = ({ name, picture }) => {
  const [broken, setBroken] = useState(false);
  return picture && !broken ? (
    <img className="avatar" src={picture} alt="" referrerPolicy="no-referrer" onError={() => setBroken(true)} />
  ) : (
    <span className="avatar" aria-hidden="true">
      {[...name][0].toUpperCase()}
    </span>
  );
};

export default Avatar;
