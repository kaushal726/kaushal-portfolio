import { useRef, useState } from "react";
import SiteFooter from "../../components/layout/SiteFooter";
import BottomSheet from "../../components/ui/BottomSheet";
import { emptyNote, PAPERS } from "../../content/guestbook";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { usePageTitle } from "../../hooks/usePageTitle";
import { useWall } from "../../hooks/useWall";
import { leaveNote } from "../../lib/guestbook";
import { fitToNote } from "../../lib/creature";
import { PHONE } from "../../lib/media";
import { glideToElement } from "../../lib/scroller";
import DrawHero from "./DrawHero";
import NoteWriter from "./NoteWriter";
import Wall from "./Wall";
import "../../styles/guestbook.css";

const NOTES_ON_PHONE = 8;
const NOTES_ON_WIDE = 12;

const problemWith = ({ name, message, strokes }) => {
  if (!strokes.length && !message.trim()) return "Draw or write something first.";
  if (!name.trim()) return "Add your name so I know who to thank.";
  return "";
};

const failureText = ({ code }) =>
  code === "too_many"
    ? "The wall can’t take more notes right now. Try again tomorrow."
    : "That didn’t stick, and your note is still here. Try again.";

const GuestbookPage = () => {
  const [note, setNote] = useState(emptyNote);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const phone = useMediaQuery(PHONE);
  const wall = useWall(phone ? NOTES_ON_PHONE : NOTES_ON_WIDE);
  const wallRef = useRef(null);
  const writerRef = useRef(null);
  usePageTitle("Guestbook");

  const change = (part) => {
    setNote((current) => ({ ...current, ...part }));
    setError("");
  };

  /** Takes what was drawn at the top, if anything, to the place where it gets a name. */
  const goWrite = (drawn) => {
    if (drawn) change({ strokes: fitToNote(drawn) });
    if (phone) setSheetOpen(true);
    else glideToElement(writerRef.current);
  };

  const submit = async (event) => {
    event.preventDefault();
    const problem = problemWith(note);
    setError(problem);
    if (problem) return;

    setSending(true);
    try {
      wall.addOwnNote(await leaveNote(note));
      setNote({ ...emptyNote, name: note.name });
      setSheetOpen(false);
      glideToElement(wallRef.current);
    } catch (failure) {
      setError(failureText(failure));
    } finally {
      setSending(false);
    }
  };

  const writer = <NoteWriter note={note} onChange={change} onSubmit={submit} sending={sending} error={error} />;

  return (
    <>
      <DrawHero onWrite={goWrite} />
      {!phone && (
        <section ref={writerRef} className="panel writer-desk" aria-label="Leave a note">
          {writer}
        </section>
      )}
      <Wall ref={wallRef} wall={wall} />
      <SiteFooter />
      {phone && sheetOpen && (
        <BottomSheet title="Your note" tint={PAPERS[note.paper]} onClose={() => setSheetOpen(false)}>
          {writer}
        </BottomSheet>
      )}
    </>
  );
};

export default GuestbookPage;
