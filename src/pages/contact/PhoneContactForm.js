import Choice from "../../components/ui/Choice";
import { letterFields, SUBJECTS, TIMES } from "./letterFields";

const NAME_ID = "contact-name";
const EMAIL_ID = "contact-email";
const MORE_ID = "contact-more";

/** The same letter as on larger screens, as one field per line for a thumb and a phone's keyboard. */
const PhoneContactForm = ({ letter, onChange, onSubmit, sending, error }) => {
  const { field, choice } = letterFields({ letter, onChange, sending });

  return (
    <form className="lines" onSubmit={onSubmit} noValidate>
      <div className="lines__line">
        <label htmlFor={NAME_ID}>Name</label>
        <input id={NAME_ID} autoComplete="name" maxLength={30} placeholder="Your name" {...field("name")} />
      </div>
      <div className="lines__line">
        <label htmlFor={EMAIL_ID}>Email</label>
        <input
          id={EMAIL_ID}
          type="email"
          autoComplete="email"
          maxLength={60}
          placeholder="you@email.com"
          {...field("email")}
        />
      </div>
      <div className="lines__line">
        <span aria-hidden="true">About</span>
        <Choice label="What is it about?" options={SUBJECTS} {...choice("subject")} />
      </div>
      <div className="lines__line">
        <span aria-hidden="true">Talk</span>
        <Choice label="When to talk" options={TIMES} {...choice("time")} />
      </div>
      <div className="lines__line lines__line--tall">
        <label htmlFor={MORE_ID}>Message</label>
        <textarea id={MORE_ID} rows={3} maxLength={600} placeholder="You can skip this" {...field("more")} />
      </div>
      <p className="contact-error" role="alert">
        {error}
      </p>
      <button type="submit" className="button contact-send" disabled={sending}>
        {sending ? "Sending…" : "Send"}
      </button>
    </form>
  );
};

export default PhoneContactForm;
