import { useCallback, useEffect, useState } from "react";

const problemText = ({ code }) =>
  code === "changed" ? "It was edited while you were reading. Here is the new text." : "That didn’t work. Try again.";

/** Loads what needs a decision, and loads it again after each one. `loadAll` must keep its identity. */
export const useReviewList = (loadAll) => {
  const [data, setData] = useState(null);
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      setData(await loadAll());
    } catch (failure) {
      setError(problemText(failure));
    }
  }, [loadAll]);

  useEffect(() => {
    load();
  }, [load]);

  const retry = () => {
    setError("");
    load();
  };

  const decide = async (id, action) => {
    setBusyId(id);
    setError("");
    try {
      await action();
    } catch (failure) {
      setError(problemText(failure));
    }
    await load();
    setBusyId(null);
  };

  return { data, busyId, error, retry, decide };
};
