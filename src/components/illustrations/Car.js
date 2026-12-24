const Wheel = ({ x }) => (
  <g transform={`translate(${x} 31)`}>
    <g className="car__wheel">
      <circle r="7" fill="#14141a" />
      <circle r="3" fill="#fff" />
      <path d="M0-7v14M-7 0H7" stroke="#14141a" strokeWidth="1.500" />
    </g>
  </g>
);

/** A small car, facing right. Its wheels turn by `--turn` and its headlight shines by `--lamp`. */
const Car = () => (
  <svg className="car" viewBox="0 0 74 38" width="74" height="38" aria-hidden="true">
    <path className="car__lamp" d="M70 21l44-13v32z" fill="#FFC933" />
    <path d="M18 14 26 4a6 6 0 0 1 5-2h15a6 6 0 0 1 5 2l8 10z" fill="#0A3F47" />
    <path d="M24 14l5-7h8v7zM41 7h6l6 7H41z" fill="#CDEDEE" />
    <rect x="4" y="13" width="66" height="18" rx="8" fill="#0C808D" />
    <rect x="64" y="17" width="6" height="7" rx="3" fill="#FFC933" />
    <rect x="4" y="17" width="4" height="7" rx="2" fill="#D43F6A" />
    <Wheel x={20} />
    <Wheel x={54} />
  </svg>
);

export default Car;
