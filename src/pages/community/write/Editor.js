import { useRef, useState } from "react";
import Cover from "../../../components/illustrations/Cover";
import BottomSheet from "../../../components/ui/BottomSheet";
import { ARTICLE, MAX_ARTICLE_LENGTH, MAX_POST_LENGTH, MAX_TITLE_LENGTH } from "../../../content/community";
import RichText from "../../../components/ui/RichText";
import CoverPicker from "./CoverPicker";
import GrowingText from "./GrowingText";
import MarkBar from "./MarkBar";

const ArticleFields = ({ draft, onChange, disabled }) => {
  const [isPicking, setIsPicking] = useState(false);
  const [isPreview, setIsPreview] = useState(false);
  const bodyRef = useRef(null);

  const pickCover = (cover) => {
    onChange({ cover });
    setIsPicking(false);
  };

  return (
    <>
      <button type="button" className="editor__cover" onClick={() => setIsPicking(true)} disabled={disabled}>
        <Cover name={draft.cover} />
        <span className="pill">Change cover</span>
      </button>
      {isPicking && (
        <BottomSheet title="Pick a cover" onClose={() => setIsPicking(false)}>
          <CoverPicker value={draft.cover} onPick={pickCover} />
        </BottomSheet>
      )}
      <GrowingText
        className="editor__title"
        aria-label="Title"
        placeholder="Title"
        maxLength={MAX_TITLE_LENGTH}
        value={draft.title}
        disabled={disabled}
        onChange={(event) => onChange({ title: event.target.value.replace(/\n/g, " ") })}
      />
      <div className="editor__tools">
        {!isPreview && <MarkBar fieldRef={bodyRef} />}
        <button type="button" className="pill" aria-pressed={isPreview} onClick={() => setIsPreview(!isPreview)}>
          Preview
        </button>
      </div>
      {isPreview ? (
        <RichText source={draft.body || "Nothing written yet."} />
      ) : (
        <GrowingText
          ref={bodyRef}
          className="editor__body"
          aria-label="Your article"
          placeholder="Start anywhere. You can fix the beginning later."
          maxLength={MAX_ARTICLE_LENGTH}
          value={draft.body}
          disabled={disabled}
          onChange={(event) => onChange({ body: event.target.value })}
        />
      )}
    </>
  );
};

const PostField = ({ draft, onChange, disabled }) => (
  <GrowingText
    className="editor__post"
    aria-label="Your post"
    placeholder="What did you figure out today?"
    maxLength={MAX_POST_LENGTH}
    value={draft.body}
    disabled={disabled}
    onChange={(event) => onChange({ body: event.target.value })}
  />
);

const Editor = (props) => (
  <div className="editor">{props.draft.kind === ARTICLE ? <ArticleFields {...props} /> : <PostField {...props} />}</div>
);

export default Editor;
