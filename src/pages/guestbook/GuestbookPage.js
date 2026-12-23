import { useRef, useState } from "react";
import PageHero from "../../components/layout/PageHero";
import SiteFooter from "../../components/layout/SiteFooter";
import BottomSheet from "../../components/ui/BottomSheet";
import Heading from "../../components/ui/Heading";
import { emptyNote, PAPERS } from "../../content/guestbook";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { usePageTitle } from "../../hooks/usePageTitle";
import { useWall } from "../../hooks/useWall";
import { leaveNote } from "../../lib/guestbook";
import { PHONE } from "../../lib/media";
import { glideToElement } from "../../lib/scroller";
import NoteWriter from "./NoteWriter";
import Wall from "./Wall";
import "../../styles/guestbook.css";

const HERO_COLORS = ["#FF8FB0", "#A9DDE0", "#FFD65C", "#FF6F91", "#FFC3D3"];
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
  const writerRef = useRef(null);
  const wallRef = useRef(null);
  usePageTitle("Guestbook");

  const change = (part) => {
    setNote((current) => ({ ...current, ...part }));
    setError("");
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

  const write = () => (phone ? setSheetOpen(true) : glideToElement(writerRef.current));
  const writer = <NoteWriter note={note} onChange={change} onSubmit={submit} sending={sending} error={error} />;

  return (
    <>
      <PageHero colors={HERO_COLORS} ink className="guestbook-hero">
        <Heading as="h1" className="display">
          Draw me something.
        </Heading>
        <p className="lead">A signature, a cat, or one honest line. Leave it on my wall.</p>
        {phone && (
          <button type="button" className="button guestbook-hero__write" onClick={write}>
            Leave a note
          </button>
        )}
      </PageHero>
      {!phone && (
        <section ref={writerRef} className="panel" aria-label="Leave a note" style={{ "--tint": "#F4F3F6" }}>
          {writer}
        </section>
      )}
      <Wall ref={wallRef} wall={wall} onWrite={write} />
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
