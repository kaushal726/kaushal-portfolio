import { useCallback, useState } from "react";
import Avatar from "../../components/ui/Avatar";
import SignInSheet from "../../components/ui/SignInSheet";
import { useUser } from "../../hooks/useUser";
import { signOut } from "../../lib/session";

const Account = () => {
  const user = useUser();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  if (!user) {
    return (
      <>
        <button type="button" className="pill" onClick={() => setOpen(true)}>
          Sign in
        </button>
        {open && <SignInSheet title="Sign in" onClose={close} />}
      </>
    );
  }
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
