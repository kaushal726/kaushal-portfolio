/** The letter folds into its envelope, which then flies off a little. */
const Envelope = ({ text }) => (
  <div className="envelope" aria-hidden="true">
    <svg viewBox="0 0 430 300">
      <rect width="430" height="300" rx="16" fill="#08505A" />
    </svg>
    <div className="envelope__letter">{text}</div>
    <svg className="envelope__front" viewBox="0 0 430 300">
      <path d="M0 8 215 165 430 8v276a16 16 0 0 1-16 16H16a16 16 0 0 1-16-16z" fill="#0C808D" />
      <path d="M4 294 180 139M426 294 250 139" stroke="#0A6672" strokeWidth="3" fill="none" />
    </svg>
    <svg className="envelope__flap" viewBox="0 0 430 200">
      <path d="M8 0h414a8 8 0 0 1 5 13L229 184a20 20 0 0 1-28 0L3 13A8 8 0 0 1 8 0z" fill="#2FA5B0" />
      <circle cx="215" cy="150" r="26" fill="#14141a" />
      <path
        d="m205 150 7 7 13-14"
        stroke="#fff"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);

const LetterSent = ({ text, email, onAgain }) => (
  <div className="sent" role="status">
    <Envelope text={text} />
    <h1 className="display">On its way.</h1>
    <p className="lead">I read every one and I’ll write back to {email}.</p>
    <button type="button" className="button" onClick={onAgain}>
      Write another
    </button>
  </div>
);

export default LetterSent;
