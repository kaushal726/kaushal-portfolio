import { useEffect } from "react";
import { Link } from "react-router-dom";
import { routes } from "../../content/site";
import { useUser } from "../../hooks/useUser";
import BottomSheet from "./BottomSheet";
import SignIn from "./SignIn";

/** Asks to sign in, and closes itself once that worked. */
const SignInSheet = ({ title, onClose }) => {
  const user = useUser();

  useEffect(() => {
    if (user) onClose();
  }, [user, onClose]);

  return (
    <BottomSheet title={title} onClose={onClose}>
      <p>Only your name and picture are shown here. Your email stays private.</p>
      <Link className="text-link" to={routes.privacy}>
        What happens with your data
      </Link>
      <SignIn />
    </BottomSheet>
  );
};

export default SignInSheet;
