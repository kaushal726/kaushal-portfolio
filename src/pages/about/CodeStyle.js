import { useState } from "react";
import Heading from "../../components/ui/Heading";
import ToggleGroup from "../../components/ui/ToggleGroup";

const CLEVER = "Clever";
const CLEAR = "Clear";

const samples = {
  [CLEVER]: `// what does this do again?
const d = (s, i) =>
  i.reduce((a, [p, q]) =>
    a && s[p] >= q
      ? { ...a, [p]: a[p] - q }
      : 0, s);`,
  [CLEAR]: `function sellItems(stock, items) {
  for (const item of items) {
    if (stock[item.id] < item.quantity) {
      throw new OutOfStock(item);
    }
    stock[item.id] -= item.quantity;
  }
  return stock;
}`,
};

const KEYWORDS = /\b(function|for|const|of|if|throw|new|return)\b/;

const highlight = (line, index) =>
  line.trim().startsWith("//") ? (
    <span key={index} className="code-muted">
      {line}
    </span>
  ) : (
    line.split(KEYWORDS).map((part, at) =>
      at % 2 ? (
        <span key={`${index}-${at}`} className="code-green">
          {part}
        </span>
      ) : (
        part
      )
    )
  );

const beliefs = [
  {
    title: "Build the whole thing",
    text: "Front end, back end and deploy. Owning every layer makes for better decisions everywhere.",
    color: "#5FC4C9",
  },
  {
    title: "Polish matters",
    text: "Loading states, error paths and small interactions are what make software feel real.",
    color: "#FFC933",
  },
];

const CodeStyle = () => {
  const [style, setStyle] = useState(CLEAR);

  return (
    <section className="panel panel--dark">
      <div className="code-style">
        <div>
          <Heading>Clarity over cleverness</Heading>
          <p className="lead">
            Boring code that reads well beats clever code nobody can debug at 2am. Both of these work. Only one is
            kind to the next person.
          </p>
          <ToggleGroup
            className="on-dark"
            label="Code style"
            options={[CLEVER, CLEAR]}
            value={style}
            onChange={setStyle}
          />
        </div>
        <pre className="code-style__sample" tabIndex={0} aria-label={`${style} version`}>
          <code key={style} className="enter">
            {samples[style].split("\n").map((line, index) => (
              <span key={index} className="code-style__line">
                {highlight(line, index)}
              </span>
            ))}
          </code>
        </pre>
      </div>
      <div className="pair">
        {beliefs.map(({ title, text, color }) => (
          <div key={title} className="card" style={{ background: color }} data-reveal>
            <h3 className="subtitle">{title}</h3>
            <p className="card__text">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CodeStyle;
