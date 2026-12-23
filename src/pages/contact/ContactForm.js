import Choice from "../../components/ui/Choice";
import Heading from "../../components/ui/Heading";
import Icon from "../../components/ui/Icon";
import { letterFields, SUBJECTS, TIMES } from "./letterFields";

const ContactForm = ({ letter, onChange, onSubmit, sending, error }) => {
  const { field, choice } = letterFields({ letter, onChange, sending });

  return (
    <form onSubmit={onSubmit} noValidate>
      <Heading as="h1" className="display">
        Say it in one line.
      </Heading>
      <p className="letter">
        Hi Kaushal, I’m{" "}
        <input
          className="letter__name"
          aria-label="Your name"
          autoComplete="name"
          maxLength={30}
          placeholder="your name"
          {...field("name")}
        />
        . I’m writing about <Choice label="What is it about?" options={SUBJECTS} {...choice("subject")} />, and I’d like
        to talk <Choice label="When to talk" options={TIMES} {...choice("time")} />. Write back to{" "}
        <input
          className="letter__email"
          aria-label="Your email"
          type="email"
          autoComplete="email"
          maxLength={60}
          placeholder="you@email.com"
          {...field("email")}
        />
        .
      </p>
      <label className="more" htmlFor="more">
        Anything else? You can skip this.
        <textarea id="more" rows={3} maxLength={600} {...field("more")} />
      </label>
      <p className="contact-error" role="alert">
        {error}
      </p>
      <button type="submit" className="button contact-send" disabled={sending}>
        {sending ? "Sending…" : "Seal and send"}
        <Icon name="mail" size={20} />
      </button>
    </form>
  );
};

export default ContactForm;
