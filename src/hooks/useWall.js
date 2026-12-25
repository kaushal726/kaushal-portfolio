import { useCallback, useEffect, useState } from "react";
import { listNotes, noteStatus } from "../lib/guestbook";

const OWN_NOTE_KEY = "guestbook-waiting-note";

/** This visitor's own note while it waits to be pinned, or null. */
export const readOwnNote = () => {
  try {
    return JSON.parse(localStorage.getItem(OWN_NOTE_KEY));
  } catch {
    return null;
  }
};

const saveOwnNote = (note) => {
  try {
    if (note) localStorage.setItem(OWN_NOTE_KEY, JSON.stringify(note));
    else localStorage.removeItem(OWN_NOTE_KEY);
  } catch {
    // Private windows can refuse storage. The note still shows until the page is closed.
  }
};

/** The notes on the wall, a page at a time, plus this visitor's own note while it waits to be pinned. */
export const useWall = (pageSize) => {
  const [wall, setWall] = useState({ status: "loading", notes: [], next: null });
  const [ownNote, setOwnNote] = useState(null);

  const loadFirst = useCallback(async () => {
    setWall((current) => ({ ...current, status: "loading" }));
    try {
      setWall({ status: "ready", ...(await listNotes({ limit: pageSize })) });
    } catch {
      setWall({ status: "error", notes: [], next: null });
    }
  }, [pageSize]);

  const loadMore = async () => {
    setWall((current) => ({ ...current, status: "loading-more" }));
    try {
      const { notes, next } = await listNotes({ limit: pageSize, before: wall.next });
      setWall({ status: "ready", notes: [...wall.notes, ...notes], next });
    } catch {
      setWall({ ...wall, status: "more-failed" });
    }
  };

  useEffect(() => {
    loadFirst();
  }, [loadFirst]);

  useEffect(() => {
    const saved = readOwnNote();
    if (!saved) return;
    noteStatus(saved.id).then(
      (status) => (status === "waiting" ? setOwnNote(saved) : saveOwnNote(null)),
      ({ code }) => code === "not_found" && saveOwnNote(null)
    );
  }, []);

  const addOwnNote = (note) => {
    saveOwnNote(note);
    setOwnNote(note);
  };

  return { ...wall, ownNote, addOwnNote, loadMore, retry: loadFirst };
};
