import Icon from "../../components/ui/Icon";
import { INKS, MAX_MESSAGE_LENGTH, MAX_NAME_LENGTH, PAPERS } from "../../content/guestbook";
import DrawingPad from "./DrawingPad";
import Swatches from "./Swatches";

const NAME_ID = "note-name";
const MESSAGE_ID = "note-message";

const NoteWriter = ({ note, onChange, onSubmit, sending, error }) => {
  const { strokes, ink, paper, message, name } = note;

  return (
    <form className="writer" onSubmit={onSubmit} noValidate>
      <div className="writer__paper" style={{ background: PAPERS[paper] }}>
        <DrawingPad
          strokes={strokes}
          ink={ink}
          disabled={sending}
          onStroke={(stroke) => onChange({ strokes: [...strokes, stroke] })}
        />
        <input
          id={MESSAGE_ID}
          className="writer__message"
          aria-label="Your note"
          autoComplete="off"
          maxLength={MAX_MESSAGE_LENGTH}
          placeholder="Write one line"
          value={message}
          disabled={sending}
          onChange={(event) => onChange({ message: event.target.value })}
        />
        <div className="writer__tools">
          <span>{MAX_MESSAGE_LENGTH - message.length} left</span>
          <button
            type="button"
            disabled={!strokes.length || sending}
            onClick={() => onChange({ strokes: strokes.slice(0, -1) })}
          >
            <Icon name="undo" size={20} />
            Undo
          </button>
          <button type="button" disabled={!strokes.length || sending} onClick={() => onChange({ strokes: [] })}>
            Clear
          </button>
        </div>
      </div>
      <div className="writer__side">
        <h2 className="subtitle wide-only">Pick a pen and a paper</h2>
        <Swatches label="Pen" kind="pen" colors={INKS} value={ink} onChange={(value) => onChange({ ink: value })} />
        <Swatches
          label="Paper"
          kind="paper"
          colors={PAPERS}
          value={paper}
          onChange={(value) => onChange({ paper: value })}
        />
        <label className="writer__label" htmlFor={NAME_ID}>
          Your name
        </label>
        <input
          id={NAME_ID}
          className="writer__name"
          autoComplete="name"
          maxLength={MAX_NAME_LENGTH}
          placeholder="How should I remember you?"
          value={name}
          disabled={sending}
          onChange={(event) => onChange({ name: event.target.value })}
        />
        <p className="writer__error" role="alert">
          {error}
        </p>
        <button type="submit" className="button writer__send" disabled={sending}>
          {sending ? "Sending…" : "Put it on the wall"}
        </button>
      </div>
    </form>
  );
};

export default NoteWriter;
