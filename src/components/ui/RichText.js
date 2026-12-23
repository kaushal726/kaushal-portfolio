import { parseBlocks, parseInline } from "../../lib/richText";

const inline = {
  text: ({ text }) => text,
  bold: ({ text }) => <b>{text}</b>,
  code: ({ text }) => <code>{text}</code>,
  link: ({ text, href }) => (
    <a href={href} target="_blank" rel="nofollow ugc noopener noreferrer">
      {text}
    </a>
  ),
};

const Inline = ({ text }) =>
  parseInline(text).map(({ type, ...part }, index) => {
    const Part = inline[type];
    return <Part key={index} {...part} />;
  });

const blocks = {
  paragraph: ({ text }) => (
    <p>
      <Inline text={text} />
    </p>
  ),
  heading: ({ text }) => (
    <h2>
      <Inline text={text} />
    </h2>
  ),
  quote: ({ text }) => (
    <blockquote>
      <Inline text={text} />
    </blockquote>
  ),
  code: ({ text }) => (
    <pre tabIndex={0}>
      <code>{text}</code>
    </pre>
  ),
  list: ({ items }) => (
    <ul>
      {items.map((item, index) => (
        <li key={index}>
          <Inline text={item} />
        </li>
      ))}
    </ul>
  ),
};

/** Draws an article's text. Everything becomes a React element, so nothing a writer types can run as code. */
const RichText = ({ source }) => (
  <div className="prose">
    {parseBlocks(source).map(({ type, ...block }, index) => {
      const Block = blocks[type];
      return <Block key={index} {...block} />;
    })}
  </div>
);

export default RichText;
