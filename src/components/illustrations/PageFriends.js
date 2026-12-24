const INK = "#14141a";

const Eyes = ({ y, apart = 21, size = 10 }) => (
  <g className="friend__eyes">
    {[-apart, apart].map((x) => (
      <g key={x} transform={`translate(${75 + x} ${y})`}>
        <circle r={size} fill="#fff" />
        <circle className="friend__pupil" r={size * 0.56} fill={INK} />
      </g>
    ))}
  </g>
);

const Mouth = (props) => <path fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" {...props} />;

const friends = [
  {
    color: "#ff9db5",
    fold: "#e5718e",
    face: (
      <>
        <Eyes y={66} apart={23} size={11} />
        <g fill="none" stroke={INK} strokeWidth="4">
          <circle cx="52" cy="66" r="17" />
          <circle cx="98" cy="66" r="17" />
          <path d="M69 63q6-5 12 0" />
        </g>
        <Mouth d="M62 95q13 11 26 0" />
      </>
    ),
  },
  {
    color: "#6fa4ff",
    fold: "#3f7ae6",
    face: (
      <>
        <path d="M35 84c4 40 20 52 40 52s36-12 40-52c-12 7-26 5-40 5s-28 2-40-5z" fill={INK} />
        <Eyes y={58} />
        <path d="M43 40q10-7 20-2M87 38q10-5 20 2" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        <path d="M59 101h32q-3 15-16 15t-16-15z" fill="#fff" />
      </>
    ),
  },
  {
    color: "#4fc98a",
    fold: "#249a5f",
    face: (
      <>
        <Eyes y={62} />
        <path d="M57 86h36q-2 23-18 23T57 86z" fill={INK} />
        <path d="M65 103q10-8 20 0-4 6-10 6t-10-6z" fill="#ff7d9b" />
      </>
    ),
  },
];

/** Three pages with a face each, who look over the top of whatever they stand behind. */
const PageFriends = () => (
  <div className="friends" aria-hidden="true">
    {friends.map(({ color, fold, face }) => (
      <svg key={color} className="friend" viewBox="0 0 150 190">
        <path d="M18 0h92l40 40v132q0 18-18 18H18q-18 0-18-18V18Q0 0 18 0z" fill={color} />
        <path d="m110 0 40 40h-26q-14 0-14-14z" fill={fold} />
        {face}
      </svg>
    ))}
  </div>
);

export default PageFriends;
