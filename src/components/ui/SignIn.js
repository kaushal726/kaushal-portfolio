import { useEffect, useRef, useState } from "react";
import { showGoogleButton } from "../../lib/googleSignIn";
import { signInWithGoogle } from "../../lib/signIn";
import "../../styles/signIn.css";

/** Google's button, and what to do when signing in fails. */
const SignIn = () => {
  const [error, setError] = useState("");
  const googleRef = useRef(null);

  useEffect(() => {
    const signIn = (idToken) => {
      setError("");
      signInWithGoogle(idToken).catch(() => setError("Signing in didn’t work. Try again."));
    };
    showGoogleButton(googleRef.current, signIn).catch(() =>
      setError("Google’s sign-in didn’t load. Refresh the page to try again.")
    );
  }, []);

  return (
    <div className="sign-in">
      <div ref={googleRef} className="sign-in__google" />
      <p className="form-error" role="alert">
        {error}
      </p>
    </div>
  );
};

export default SignIn;
