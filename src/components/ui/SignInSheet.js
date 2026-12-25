import { useEffect } from "react";
import { Link } from "react-router-dom";
import { routes } from "../../content/site";
import { useUser } from "../../hooks/useUser";
import BottomSheet from "./BottomSheet";
import Icon from "./Icon";
import SignatureField from "./SignatureField";
import SignIn from "./SignIn";
import SmallName from "./SmallName";

const reasons = [
  { icon: "heart", text: "Like what you read" },
  { icon: "pen", text: "Publish your own posts" },
  { icon: "check", text: "Stay signed in for 6 months" }, // SESSION_DAYS in api/src/constants.ts
];

const Cover = () => (
  <>
    <SignatureField />
    <SmallName />
  </>
);

/** Asks to sign in, and closes itself once that worked. */
const SignInSheet = ({ title, onClose }) => {
  const user = useUser();

  useEffect(() => {
    if (user) onClose();
  }, [user, onClose]);

  return (
    <BottomSheet title={title} cover={<Cover />} onClose={onClose}>
      <ul className="sign-in-reasons">
        {reasons.map(({ icon, text }) => (
          <li key={icon}>
            <Icon name={icon} />
            {text}
          </li>
        ))}
      </ul>
      <SignIn />
      <p className="sign-in-note">
        Only your name and picture are shown. Your email stays private.{" "}
        <Link to={routes.privacy} onClick={onClose}>
          What happens with your data
        </Link>
      </p>
    </BottomSheet>
  );
};

export default SignInSheet;
