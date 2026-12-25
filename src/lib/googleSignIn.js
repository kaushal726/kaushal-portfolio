const SCRIPT_URL = "https://accounts.google.com/gsi/client";
const MAX_BUTTON_WIDTH = 300; // px. Google takes no percentages
const CLIENT_ID = process.env.REACT_APP_GOOGLE_CLIENT_ID;

let loading = null;

const loadGoogle = () => {
  loading ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = SCRIPT_URL;
    script.async = true;
    script.onload = () => resolve(window.google.accounts.id);
    script.onerror = () => {
      loading = null;
      reject(new Error("Google sign-in did not load"));
    };
    document.head.appendChild(script);
  });
  return loading;
};

/** Draws Google's own button into `parent`. `onToken` gets the ID token once an account is picked. */
export const showGoogleButton = async (parent, onToken) => {
  const google = await loadGoogle();
  google.initialize({ client_id: CLIENT_ID, callback: ({ credential }) => onToken(credential) });
  google.renderButton(parent, {
    theme: "outline",
    size: "large",
    shape: "pill",
    text: "continue_with",
    width: Math.min(MAX_BUTTON_WIDTH, parent.clientWidth),
  });
};
