import { signOut } from "../../lib/session";
import Avatar from "./Avatar";
import BottomSheet from "./BottomSheet";
import "../../styles/accountSheet.css";

/** Who is signed in, and the way out. */
const AccountSheet = ({ user, onClose }) => {
  const leave = () => {
    onClose();
    signOut();
  };

  return (
    <BottomSheet title="Signed in" onClose={onClose}>
      <div className="signed-in">
        <Avatar {...user} />
        <b>{user.name}</b>
        <button type="button" className="button" onClick={leave}>
          Sign out
        </button>
      </div>
    </BottomSheet>
  );
};

export default AccountSheet;
