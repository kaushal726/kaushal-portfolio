import "../../styles/nimbuMirchi.css";

const THREAD = "#14141a";
// Seven chillies on the thread, as it is done: how far down each one is tied, and where it points (degrees, 0 is down).
const CHILLIES = [
  { y: 34, turn: -78 },
  { y: 44, turn: 74 },
  { y: 55, turn: -70 },
  { y: 66, turn: 66 },
  { y: 77, turn: -60 },
  { y: 88, turn: 56 },
  { y: 97, turn: -42 },
];

// The thread goes through it just under its cap, so the stem sticks out on the other side.
const Chilli = ({ y, turn }) => (
  <g transform={`translate(76 ${y}) rotate(${turn}) scale(${Math.sign(turn)} 1) translate(0 -13)`}>
    <path
      d="M-8 6C-10 24-8 44 9 66c2 2 4 1 3-2C7 46 9 26 8 6z"
      fill="#37a853"
      stroke="#176b35"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path d="M-3 16c0 11 1 20 5 29" fill="none" stroke="#a9e3b4" strokeWidth="2.8" strokeLinecap="round" />
    <path d="M0 0q1-7-3-12" fill="none" stroke="#176b35" strokeWidth="3.6" strokeLinecap="round" />
    <path d="M-9 9c0-8 4-11 9-11s9 3 9 11q-5-3-9 0-4-3-9 0z" fill="#176b35" />
  </g>
);

/** A lemon and seven green chillies on a thread, hung up against the evil eye. It sways, and the lemon a little after the rest. */
const NimbuMirchi = () => (
  <svg className="nimbu" viewBox="0 0 152 216" aria-hidden="true">
    <path d="M76 0v112" stroke={THREAD} strokeWidth="2.6" />
    {CHILLIES.map((chilli) => (
      <Chilli key={chilli.y} {...chilli} />
    ))}
    <g className="nimbu__lemon">
      <path d="M76 104v90" stroke={THREAD} strokeWidth="2.6" />
      <path
        d="M41 152c0-3 4-4 6-8 5-10 16-16 29-16s24 6 29 16c2 4 6 5 6 8s-4 4-6 8c-5 10-16 16-29 16s-24-6-29-16c-2-4-6-5-6-8z"
        fill="#ffd22e"
        stroke="#d9a200"
        strokeWidth="1.8"
      />
      <path d="M97 160c-4 6-11 9-19 10" fill="none" stroke="#e8b400" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M55 146c3-6 9-9 16-10" fill="none" stroke="#fff3b8" strokeWidth="4.4" strokeLinecap="round" />
      <path d="m69 191 8-4 9 4 2 9-7 8h-9l-6-8z" fill={THREAD} />
    </g>
  </svg>
);

export default NimbuMirchi;
