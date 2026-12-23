import { useCallback, useEffect, useRef, useState } from "react";
import { listOwnPosts, listPosts } from "../lib/community";

const PAGE_SIZE = 8;

/** Posts for one tab of the feed: `kind` is "article", "post", "mine", or empty for everything live. */
export const useFeed = (kind, isSignedIn) => {
  const [feed, setFeed] = useState({ status: "loading", posts: [], next: null });
  const latest = useRef(0); // only the newest request may change the page

  const load = useCallback(
    async (previous) => {
      latest.current += 1;
      const request = latest.current;
      const show = (next) => request === latest.current && setFeed(next);
      show(previous ? { ...previous, status: "loading-more" } : { status: "loading", posts: [], next: null });
      try {
        const page =
          kind === "mine"
            ? { posts: await listOwnPosts(), next: null }
            : await listPosts({ limit: PAGE_SIZE, before: previous?.next, ...(kind && { kind }) });
        show({ status: "ready", posts: [...(previous?.posts ?? []), ...page.posts], next: page.next });
      } catch {
        show(previous ? { ...previous, status: "more-failed" } : { status: "error", posts: [], next: null });
      }
    },
    [kind]
  );

  // Loads again after signing in or out, because likes and one's own posts change with the person.
  useEffect(() => {
    load();
  }, [load, isSignedIn]);

  return { ...feed, retry: () => load(), loadMore: () => load(feed) };
};
