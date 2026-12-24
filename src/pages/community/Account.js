import { useCallback, useState } from "react";
import Avatar from "../../components/ui/Avatar";
import GoogleMark from "../../components/ui/GoogleMark";
import NameBadge from "../../components/ui/NameBadge";
import SignInSheet from "../../components/ui/SignInSheet";
import { useUser } from "../../hooks/useUser";
import { signOut } from "../../lib/session";

/** Says what signing in is for, and offers it. */
const Join = () => {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <div className="join is-dark">
      <NameBadge />
      <div className="join__text">
        <h2>Sign in to post here</h2>
        <p>Anyone can start writing. To send it to me, or to like a post, sign in with Google.</p>
      </div>
      <button type="button" className="button button--light" onClick={() => setOpen(true)}>
        <GoogleMark />
        Sign in with Google
      </button>
      {open && <SignInSheet title="Sign in" onClose={close} />}
    </div>
  );
};

const Account = () => {
  const user = useUser();
  if (!user) return <Join />;
  return (
    <div className="account">
      <Avatar {...user} />
      <b>{user.name}</b>
      <button type="button" className="pill" onClick={signOut}>
        Sign out
      </button>
    </div>
  );
};

export default Account;
