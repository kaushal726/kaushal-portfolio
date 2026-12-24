import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ButtonLink from "../../components/ui/ButtonLink";
import Icon from "../../components/ui/Icon";
import { ARTICLE, MAX_POST_LENGTH, POST } from "../../content/community";
import { routes } from "../../content/site";
import { keepDraft, readDraft } from "../../lib/draft";

/** An article that was left half written. It has to be finished first, because the device keeps one draft. */
const Unfinished = ({ name }) => (
  <div className="start">
    <p className="start__label">You left this half written</p>
    <p className="start__text">{name}</p>
    <div className="start__end">
      <ButtonLink to={routes.communityWrite} icon="arrowRight">
        Finish it
      </ButtonLink>
    </div>
  </div>
);

const NewPost = ({ draft }) => {
  const [text, setText] = useState(draft.kind === POST ? draft.body : "");
  const navigate = useNavigate();

  const goOn = (event) => {
    event.preventDefault();
    keepDraft({ ...draft, kind: POST, body: text });
    navigate(routes.communityWrite);
  };

  return (
    <form className="start" onSubmit={goOn}>
      <label className="start__label" htmlFor="start-text">
        This one’s yours
      </label>
      <textarea
        id="start-text"
        className="start__text"
        placeholder="So, what happened today?"
        maxLength={MAX_POST_LENGTH}
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <div className="start__end">
        <span>{MAX_POST_LENGTH - text.length} letters left</span>
        <button type="submit" className="button" disabled={!text.trim()}>
          Next
          <Icon name="arrowRight" size={18} />
        </button>
      </div>
    </form>
  );
};

/** An empty page on the welcome screen. What you write on it is waiting for you on the writing page. */
const StartSheet = () => {
  const [draft] = useState(readDraft);
  const isArticleBegun = draft.kind === ARTICLE && (draft.title || draft.body);
  return isArticleBegun ? <Unfinished name={draft.title || draft.body} /> : <NewPost draft={draft} />;
};

export default StartSheet;
