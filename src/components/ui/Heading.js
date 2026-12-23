/** A heading whose words ease in one after another. */
const Heading = ({ as: Tag = "h2", className = "title", children }) => (
  <Tag className={className} data-reveal>
    {children.split(" ").map((word, index) => (
      <span key={index}>
        {index > 0 && " "}
        <span className="word" data-word>
          {word}
        </span>
      </span>
    ))}
  </Tag>
);

export default Heading;
