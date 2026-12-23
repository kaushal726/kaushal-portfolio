import { forwardRef } from "react";
import Heading from "../../components/ui/Heading";
import MoreButton from "../../components/ui/MoreButton";
import Notice from "../../components/ui/Notice";
import WallNote from "./WallNote";

const PLACEHOLDERS = [0, 1, 2, 3];

const LoadingNotes = () => (
  <div className="wall__notes" role="status" aria-label="Loading the notes">
    {PLACEHOLDERS.map((key) => (
      <div key={key} className="sticky sticky--loading" />
    ))}
  </div>
);

const Message = ({ text, action, onAction }) => (
  <Notice text={text}>
    <button type="button" className="button" onClick={onAction}>
      {action}
    </button>
  </Notice>
);

const Wall = forwardRef(({ wall, onWrite }, ref) => {
  const { status, notes, next, ownNote, loadMore, retry } = wall;
  const isEmpty = !notes.length && !ownNote;

  return (
    <section ref={ref} className="panel wall" style={{ "--tint": "#FFE3EA" }}>
      <Heading>The wall</Heading>
      <p className="lead wall__drag-hint">Drag the notes around. Nobody else will see the mess.</p>
      {status === "loading" && !ownNote && <LoadingNotes />}
      {status === "error" && <Message text="The notes didn’t load." action="Try again" onAction={retry} />}
      {status === "ready" && isEmpty && (
        <Message text="Nothing here yet. The first note is yours." action="Leave a note" onAction={onWrite} />
      )}
      {!isEmpty && (
        <div className="wall__notes">
          {ownNote && <WallNote key={ownNote.id} note={ownNote} tag="Only you see this until I pin it" />}
          {notes.map((note) => (
            <WallNote key={note.id} note={note} />
          ))}
        </div>
      )}
      {next && (
        <MoreButton status={status} onClick={loadMore}>
          More notes
        </MoreButton>
      )}
    </section>
  );
});

export default Wall;
