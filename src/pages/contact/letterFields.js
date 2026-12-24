export const SUBJECTS = [
  "a web app",
  "an API",
  "a shop or billing system",
  "a job",
  "something you wrote",
  "nothing much, just hello",
];
export const TIMES = ["this month", "this week", "in a few months", "whenever you’re free"];

const EMAIL_SHAPE = /^\S+@\S+\.\S+$/;

/** What is wrong with an answer, or "" when it is fine. */
export const problems = {
  name: ({ name }) => (name.trim() ? "" : "I need a name to say hello back to."),
  email: ({ email }) => (EMAIL_SHAPE.test(email.trim()) ? "" : "That email doesn’t look complete."),
};

export const emptyLetter = { name: "", subject: SUBJECTS[0], time: TIMES[0], email: "", more: "" };

/** Props that tie the inputs of a contact form to the letter being written. */
export const letterFields = ({ letter, onChange, sending }) => ({
  field: (name) => ({
    name,
    value: letter[name],
    disabled: sending,
    onChange: (event) => onChange({ [name]: event.target.value }),
  }),
  choice: (name) => ({
    value: letter[name],
    disabled: sending,
    onChange: (option) => onChange({ [name]: option }),
  }),
});
