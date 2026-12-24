import { forwardRef, useRef } from "react";
import Heading from "../../components/ui/Heading";
import MoreButton from "../../components/ui/MoreButton";
import Notice from "../../components/ui/Notice";
import { withFirstNotes } from "../../content/firstNotes";
import { useSeen } from "../../hooks/useSeen";
import WallNote from "./WallNote";

const PLACEHOLDERS = [0, 1, 2, 3];

const LoadingNotes = () => (
  <div className="wall__notes" role="status" aria-label="Loading the notes">
    {PLACEHOLDERS.map((key) => (
      <div key={key} className="sticky sticky--loading" />
    ))}
  </div>
);

const Wall = forwardRef(({ wall }, ref) => {
  const { status, notes: written, next, ownNote, loadMore, retry } = wall;
  const notes = status === "ready" && !next ? withFirstNotes(written) : written;
  const notesRef = useRef(null);
  const seen = useSeen(notesRef); // the drawings draw themselves once someone is there

  return (
    <section ref={ref} className="panel panel--dark wall">
      <Heading>The wall</Heading>
      <p className="lead wall__drag-hint">Drag the notes around. Nobody else will see the mess.</p>
      {status === "loading" && !ownNote && <LoadingNotes />}
      {status === "error" && (
        <Notice text="The notes didn’t load.">
          <button type="button" className="button button--light" onClick={retry}>
            Try again
          </button>
        </Notice>
      )}
      <div ref={notesRef} className={`wall__notes ${seen ? "is-seen" : ""}`}>
        {ownNote && <WallNote key={ownNote.id} note={ownNote} tag="Only you see this until I pin it" />}
        {notes.map((note) => (
          <WallNote key={note.id} note={note} />
        ))}
      </div>
      {next && (
        <MoreButton status={status} onClick={loadMore}>
          More notes
        </MoreButton>
      )}
    </section>
  );
});

export default Wall;
