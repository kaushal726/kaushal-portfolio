import { useState } from "react";
import PageHero from "../../components/layout/PageHero";
import SiteFooter from "../../components/layout/SiteFooter";
import Heading from "../../components/ui/Heading";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { usePageTitle } from "../../hooks/usePageTitle";
import { PHONE } from "../../lib/media";
import { glideTo } from "../../lib/scroller";
import { sendLetter } from "../../lib/sendLetter";
import ContactForm from "./ContactForm";
import DirectWays from "./DirectWays";
import { emptyLetter, problems } from "./letterFields";
import LetterSent from "./LetterSent";
import PhoneChat from "./PhoneChat";
import "../../styles/contact.css";

const HERO_COLORS = ["#F6F2EA", "#BFE4E4", "#FBF8F2", "#DDF0EE", "#F6F2EA"];
const CHAT_COLORS = ["#E4F2F0", "#BFE4E4", "#F6F2EA", "#D9E4FB", "#E4F2F0"];

const sentence = ({ name, subject, time }) =>
  `Hi Kaushal, I’m ${name.trim()}. I’m writing about ${subject}, and I’d like to talk ${time}.`;

const ContactPage = () => {
  const [letter, setLetter] = useState(emptyLetter);
  const [status, setStatus] = useState("writing"); // "writing" | "sending" | "sent"
  const [error, setError] = useState("");
  const phone = useMediaQuery(PHONE);
  usePageTitle("Contact");

  const change = (part) => {
    setLetter((current) => ({ ...current, ...part }));
    setError("");
  };

  const submit = async (event) => {
    event.preventDefault();
    const problem = problems.name(letter) || problems.email(letter);
    setError(problem);
    if (problem) return;

    setStatus("sending");
    try {
      const message = [sentence(letter), letter.more.trim()].filter(Boolean).join("\n\n");
      await sendLetter({ name: letter.name.trim(), email: letter.email.trim(), message });
      setStatus("sent");
      glideTo(0);
    } catch {
      setStatus("writing");
      setError("That didn’t go through, and your message is still here. Try again, or copy my email below.");
    }
  };

  const writeAnother = () => {
    setLetter((current) => ({ ...current, more: "" }));
    setStatus("writing");
  };

  const sent = status === "sent";
  const form = { letter, onChange: change, onSubmit: submit, sending: status === "sending", error };

  return (
    <>
      <PageHero colors={phone ? CHAT_COLORS : HERO_COLORS} ink className="contact-hero">
        {sent && <LetterSent text={sentence(letter)} email={letter.email.trim()} onAgain={writeAnother} />}
        {!sent && !phone && <ContactForm {...form} />}
        {!sent && phone && (
          <>
            <Heading as="h1" className="display">
              Say hi.
            </Heading>
            <PhoneChat {...form} />
          </>
        )}
      </PageHero>
      <DirectWays />
      <SiteFooter />
    </>
  );
};

export default ContactPage;
