const KEY = "portfolio-session";

const read = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY));
  } catch {
    return null;
  }
};

let session = read(); // { token, user: { name, picture, isOwner } }, or null when nobody is signed in
const listeners = new Set();

export const getSession = () => session;

export const setSession = (next) => {
  session = next;
  try {
    if (next) localStorage.setItem(KEY, JSON.stringify(next));
    else localStorage.removeItem(KEY);
  } catch {
    // Private windows can refuse storage. The session then lasts until the page is closed.
  }
  listeners.forEach((listener) => listener());
};

export const signOut = () => setSession(null);

export const onSession = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
