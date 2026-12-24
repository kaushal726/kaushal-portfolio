import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Icon from "../../components/ui/Icon";
import { prefersReducedMotion } from "../../lib/media";
import { glideTo } from "../../lib/scroller";
import { letterFields, problems, SUBJECTS, TIMES } from "./letterFields";
import "../../styles/phoneChat.css";

const TYPING_TIME = 620; // ms the dots show before my next line
const MENU_ROOM = 112; // px at the bottom that the menu covers
const KEYBOARD_GAP = 14;

const capital = (text) => text.charAt(0).toUpperCase() + text.slice(1);

const steps = [
  { name: "subject", ask: () => "Hey! What brings you here?", options: SUBJECTS },
  { name: "time", ask: () => "Nice. When do you want to talk?", options: TIMES },
  { name: "name", ask: () => "Cool. And you are?", label: "Your name", input: { autoComplete: "name", maxLength: 30 } },
  {
    name: "email",
    ask: ({ name }) => `Good to meet you, ${name.trim()}. Where do I write back?`,
    label: "you@email.com",
    input: { type: "email", inputMode: "email", autoComplete: "email", autoCapitalize: "none", maxLength: 60 },
  },
  { name: "more", ask: () => "Anything else? You can skip this one.", label: "Type a message", long: true },
];
const LAST = steps.length;

/** Something I say. The newest one shows typing dots first. */
const Mine = ({ children, isNew }) => {
  const [typing, setTyping] = useState(isNew && !prefersReducedMotion());
  useEffect(() => {
    if (!typing) return undefined;
    const timer = setTimeout(() => setTyping(false), TYPING_TIME);
    return () => clearTimeout(timer);
  }, [typing]);

  return (
    <p className="chat__mine">
      {typing ? (
        <span className="chat__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      ) : (
        children
      )}
    </p>
  );
};

const Options = ({ step, onPick }) => (
  <div className="chat__options" role="group" aria-label={step.ask()}>
    {step.options.map((option) => (
      <button key={option} type="button" onClick={() => onPick(option)}>
        {capital(option)}
      </button>
    ))}
  </div>
);

const Writer = ({ step, field, onSend }) => {
  const inputRef = useRef(null);
  // At once, inside the tap that led here: later on, a phone would not open its keyboard.
  useLayoutEffect(() => inputRef.current.focus({ preventScroll: true }), []);
  const props = { ref: inputRef, "aria-label": step.label, placeholder: step.label, ...step.input, ...field };

  return (
    <form
      className="chat__writer"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        onSend();
      }}
    >
      {step.long ? <textarea rows={2} {...props} maxLength={600} /> : <input enterKeyHint="next" {...props} />}
      {step.long && !field.value.trim() ? (
        <button type="submit" className="chat__skip">
          Skip
        </button>
      ) : (
        <button type="submit" className="chat__go" aria-label="Next">
          <Icon name="arrowRight" size={22} stroke={2.6} />
        </button>
      )}
    </form>
  );
};

/** The letter as a chat, for a phone: I ask, they tap or type. Any answer can be tapped to change it. */
const PhoneChat = ({ letter, onChange, onSubmit, sending, error }) => {
  const [reached, setReached] = useState(0);
  const [current, setCurrent] = useState(0);
  const [problem, setProblem] = useState("");
  const chatRef = useRef(null);
  const answerRef = useRef(null);
  const { field } = letterFields({ letter, onChange, sending });
  const step = steps[current];

  const goOn = () => {
    const next = Math.max(reached, current + 1);
    setProblem("");
    setReached(next);
    setCurrent(next);
  };

  const pick = (option) => {
    onChange({ [step.name]: option });
    goOn();
  };

  const send = () => {
    const found = problems[step.name]?.(letter) ?? "";
    setProblem(found);
    if (!found) goOn();
  };

  // Keep the place to answer above the menu and the keyboard as the chat grows.
  const started = reached > 0;
  useEffect(() => {
    if (!started) return undefined;
    const observer = new ResizeObserver(() => {
      const { height, offsetTop } = window.visualViewport;
      const floor = Math.min(window.innerHeight - MENU_ROOM, offsetTop + height - KEYBOARD_GAP);
      const hidden = answerRef.current.getBoundingClientRect().bottom - floor;
      if (hidden > 0) glideTo(window.scrollY + hidden);
    });
    observer.observe(chatRef.current);
    return () => observer.disconnect();
  }, [started]);

  return (
    <div ref={chatRef} className="chat">
      <div className="chat__lines" role="log" aria-label="Chat with Kaushal">
        {steps.slice(0, reached + 1).map(({ name, ask, long }, i) => (
          <div key={name} className="chat__turn">
            <Mine isNew={i === reached && i > 0}>{ask(letter)}</Mine>
            {i < reached && (
              <button
                type="button"
                className={`chat__theirs ${i === current ? "is-changing" : ""}`}
                aria-label={`${capital(letter[name].trim() || "Nothing to add")}. Change this`}
                disabled={sending}
                onClick={() => setCurrent(i)}
              >
                {long || name === "email" ? letter[name].trim() || "Nothing to add" : capital(letter[name].trim())}
              </button>
            )}
          </div>
        ))}
        {reached === LAST && <Mine isNew>That’s all I need. Send it my way?</Mine>}
      </div>

      <div ref={answerRef} className="chat__answer">
        <p className="contact-error" role="alert">
          {problem || error}
        </p>
        {step?.options && <Options key={step.name} step={step} onPick={pick} />}
        {step && !step.options && <Writer key={step.name} step={step} field={field(step.name)} onSend={send} />}
        {!step && (
          <form onSubmit={onSubmit}>
            <button type="submit" className="button chat__send" disabled={sending}>
              {sending ? "Sending…" : "Send it"}
              <Icon name="arrowRight" size={20} stroke={2.4} />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default PhoneChat;
