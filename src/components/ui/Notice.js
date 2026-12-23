/** What a list says when it has nothing to show, with a way forward. */
const Notice = ({ text, children }) => (
  <div className="notice">
    <p className="subtitle">{text}</p>
    {children}
  </div>
);

export default Notice;
