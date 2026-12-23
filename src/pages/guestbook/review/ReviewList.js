import ConfirmButton from "../../../components/ui/ConfirmButton";
import StickyNote from "../StickyNote";

const ReviewList = ({ title, empty, color, notes, busyId, onPin, onRemove }) => (
  <section className="panel" style={{ "--tint": color }}>
    <h2 className="title">{title}</h2>
    {!notes.length && <p className="lead">{empty}</p>}
    <div className="review-notes">
      {notes.map((note) => (
        <div key={note.id}>
          <StickyNote note={note} />
          <div className="row">
            {onPin && (
              <button type="button" className="button" disabled={busyId === note.id} onClick={() => onPin(note.id)}>
                Pin
              </button>
            )}
            <ConfirmButton question="Remove for good?" disabled={busyId === note.id} onConfirm={() => onRemove(note.id)}>
              Remove
            </ConfirmButton>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default ReviewList;
