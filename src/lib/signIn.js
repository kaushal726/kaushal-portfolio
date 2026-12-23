import { callApi } from "./api";
import { setSession } from "./session";

export const signInWithGoogle = async (idToken) =>
  setSession(await callApi("/auth/google", { method: "POST", body: { idToken } }));
