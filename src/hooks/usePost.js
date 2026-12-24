import { useCallback, useEffect, useState } from "react";
import { firstPost } from "../content/firstPosts";
import { readPost } from "../lib/community";
import { useUser } from "./useUser";

/** One post by its id. `status` is "loading", "ready", "missing" or "error". */
export const usePost = (id) => {
  const [state, setState] = useState({ status: "loading", post: null });
  const isSignedIn = Boolean(useUser());

  const load = useCallback(() => {
    const first = firstPost(id);
    if (first) {
      setState({ status: "ready", post: first });
      return undefined;
    }
    let isCurrent = true;
    setState((current) => (current.post?.id === id ? current : { status: "loading", post: null }));
    readPost(id).then(
      (post) => isCurrent && setState({ status: "ready", post }),
      ({ code }) => isCurrent && setState({ status: code === "not_found" ? "missing" : "error", post: null })
    );
    return () => {
      isCurrent = false;
    };
  }, [id]);

  // Loads again after signing in or out: what a person may see, and what they liked, depends on who they are.
  useEffect(load, [load, isSignedIn]);

  return { ...state, retry: load };
};
