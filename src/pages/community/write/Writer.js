import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import SignInSheet from "../../../components/ui/SignInSheet";
import ToggleGroup from "../../../components/ui/ToggleGroup";
import { ARTICLE, POST } from "../../../content/community";
import { postPath } from "../../../content/site";
import { useUser } from "../../../hooks/useUser";
import { editPost, publishPost } from "../../../lib/community";
import { draftProblem, dropDraft, keepDraft, lengthText } from "../../../lib/draft";
import Editor from "./Editor";

const kinds = { Article: ARTICLE, Post: POST };

const failures = {
  too_many: "That’s enough for one day. Your draft is safe here, so send it tomorrow.",
  not_found: "This one isn’t here any more.",
};

/** Writes something new, or rewrites the post with `postId`. Only a new draft is kept on the device. */
const Writer = ({ initial, postId }) => {
  const [draft, setDraft] = useState(initial);
  const [error, setError] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [askSignIn, setAskSignIn] = useState(false);
  const closeSignIn = useCallback(() => setAskSignIn(false), []);
  const user = useUser();
  const navigate = useNavigate();

  const change = (part) => {
    const next = { ...draft, ...part };
    setDraft(next);
    setError("");
    if (!postId) keepDraft(next);
  };

  const send = async () => {
    const problem = draftProblem(draft);
    setError(problem);
    if (problem) return;
    if (!user) {
      setAskSignIn(true);
      return;
    }
    setIsSending(true);
    try {
      const post = await (postId ? editPost(postId, draft) : publishPost(draft));
      if (!postId) dropDraft();
      navigate(postPath(post.id), { replace: true });
    } catch ({ code }) {
      setIsSending(false);
      if (code === "unauthorized") setAskSignIn(true);
      else setError(failures[code] ?? "That didn’t send. Your words are still here, so try again.");
    }
  };

  return (
    <section className="panel write">
      {!postId && (
        <ToggleGroup
          label="Kind"
          options={Object.keys(kinds)}
          value={Object.keys(kinds).find((name) => kinds[name] === draft.kind)}
          onChange={(name) => change({ kind: kinds[name] })}
        />
      )}
      <Editor draft={draft} onChange={change} disabled={isSending} />
      <div className="write__end">
        <div>
          <p className="write__length">{lengthText(draft)}</p>
          <p className="form-error" role="alert">
            {error}
          </p>
        </div>
        <button type="button" className="button write__send" onClick={send} disabled={isSending}>
          {isSending ? "Sending…" : user?.isOwner ? "Publish" : "Send to Kaushal"}
        </button>
      </div>
      {!user?.isOwner && (
        <p className="write__hint">
          {!user && "You’ll sign in with Google when you send it. "}I read everything before it goes up.
        </p>
      )}
      {askSignIn && <SignInSheet title="Sign in to send it" onClose={closeSignIn} />}
    </section>
  );
};

export default Writer;
