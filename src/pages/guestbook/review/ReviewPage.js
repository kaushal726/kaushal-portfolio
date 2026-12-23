import OwnerPage from "../../../components/layout/OwnerPage";
import ReviewProblem from "../../../components/ui/ReviewProblem";
import { useReviewList } from "../../../hooks/useReviewList";
import { listNotes, listWaitingNotes, pinNote, removeNote } from "../../../lib/guestbook";
import ReviewList from "./ReviewList";
import "../../../styles/guestbook.css";
import "../../../styles/guestbookReview.css";

const PAGE = { limit: 24 };

const loadNotes = async () => {
  const [waiting, pinned] = await Promise.all([listWaitingNotes(PAGE), listNotes(PAGE)]);
  return { waiting: waiting.notes, pinned: pinned.notes };
};

const LoadingNotes = () => (
  <section className="panel" role="status" aria-label="Loading the notes" style={{ "--tint": "#F4F3F6" }}>
    <div className="review-notes">
      <div className="sticky sticky--loading" />
      <div className="sticky sticky--loading" />
    </div>
  </section>
);

const NoteLists = () => {
  const { data, busyId, error, retry, decide } = useReviewList(loadNotes);
  const remove = (id) => decide(id, () => removeNote(id));

  return (
    <>
      {error && <ReviewProblem text={error} onRetry={retry} />}
      {!data && !error && <LoadingNotes />}
      {data && (
        <>
          <ReviewList
            title="Waiting"
            empty="Nothing to review. New notes show up here first."
            color="#F4F3F6"
            notes={data.waiting}
            busyId={busyId}
            onPin={(id) => decide(id, () => pinNote(id))}
            onRemove={remove}
          />
          <ReviewList
            title="On the wall"
            empty="No notes on the wall yet."
            color="#FFE3EA"
            notes={data.pinned}
            busyId={busyId}
            onRemove={remove}
          />
        </>
      )}
    </>
  );
};

const ReviewPage = () => (
  <OwnerPage title="New notes">
    <NoteLists />
  </OwnerPage>
);

export default ReviewPage;
