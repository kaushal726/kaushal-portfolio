const LABEL = { fontFamily: "Gabarito", fontWeight: "700", textAnchor: "middle" };

const Cylinder = ({ x, y, width, height, fill, top = "#fff" }) => {
  const half = width / 2;
  const lid = half * 0.3;
  return (
    <g>
      <path
        d={`M${x} ${y}v${height}a${half} ${lid} 0 0 0 ${width} 0v${-height}z`}
        fill={fill}
      />
      <ellipse cx={x + half} cy={y} rx={half} ry={lid} fill={top} />
    </g>
  );
};

const modules = ["#FFC933", "#5FC4C9", "#8CBBFF", "#7BD69C", "#FFB0C6", "#C9B8FF"];

export const ModularMonolithArt = () => (
  <svg viewBox="0 0 420 330" width="100%" role="img" aria-label="Six modules inside one service, with one database">
    <rect x="52" y="22" width="316" height="184" rx="28" fill="#14141a" />
    {modules.map((color, index) => (
      <rect
        key={color}
        x={76 + (index % 3) * 92}
        y={46 + Math.floor(index / 3) * 70}
        width="84"
        height="62"
        rx="15"
        fill={color}
      />
    ))}
    <path d="M210 206v26" stroke="#0F5130" strokeWidth="7" strokeLinecap="round" />
    <g className="bob">
      <Cylinder x={146} y={250} width={128} height={38} fill="#0F5130" />
    </g>
  </svg>
);

const tenants = [
  { x: 40, color: "#6B4BD8" },
  { x: 166, color: "#0C808D" },
  { x: 292, color: "#D3436B" },
];

export const MultiTenantArt = () => (
  <svg viewBox="0 0 420 330" width="100%" role="img" aria-label="Three customers, each with their own lane into one database">
    {tenants.map(({ x, color }, index) => (
      <g key={color}>
        <path d={`M${x} 70l44-38 44 38v56a12 12 0 0 1-12 12H${x + 12}a12 12 0 0 1-12-12z`} fill="#fff" />
        <path d={`M${x + 30} 138v-32a14 14 0 0 1 28 0v32z`} fill={color} />
        <path
          d={`M${x + 44} 138v34L${150 + index * 60} 206`}
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeDasharray="2 13"
          strokeLinecap="round"
          className="dsh"
        />
      </g>
    ))}
    <Cylinder x={110} y={222} width={200} height={66} fill="#14141a" />
    {tenants.map(({ color }, index) => (
      <rect key={color} x={128 + index * 57} y="262" width="50" height="26" rx="9" fill={color} />
    ))}
  </svg>
);

export const LocalFirstArt = () => (
  <svg viewBox="0 0 420 330" width="100%" role="img" aria-label="A phone that keeps its own data and sends it to the cloud later">
    <rect x="44" y="24" width="158" height="284" rx="30" fill="#14141a" />
    <rect x="57" y="38" width="132" height="256" rx="19" fill="#fff" />
    <path d="M76 66h62M76 88h92" stroke="#dcdce3" strokeWidth="9" strokeLinecap="round" />
    <Cylinder x={83} y={136} width={80} height={48} fill="#1741A6" top="#8CBBFF" />
    <rect x="72" y="232" width="102" height="38" rx="13" fill="#FFC933" />
    <text x="123" y="257" fontSize="18" fill="#14141a" {...LABEL}>
      Saved
    </text>
    <path
      d="M212 190c34 26 62 14 82-28"
      fill="none"
      stroke="#14141a"
      strokeWidth="6"
      strokeDasharray="2 14"
      strokeLinecap="round"
      className="dsh"
    />
    <g className="bob">
      <path d="M262 140a34 34 0 0 1 14-65 46 46 0 0 1 87-3 34 34 0 0 1 11 68z" fill="#fff" />
      <path d="m300 108 14 14 26-28" fill="none" stroke="#1F8F4E" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </svg>
);

const edgePoints = [
  [128, 118],
  [214, 72],
  [288, 142],
  [172, 214],
  [262, 238],
];

export const EdgeArt = () => (
  <svg viewBox="0 0 420 330" width="100%" role="img" aria-label="A globe with the same small app running in many places">
    <circle cx="210" cy="164" r="134" fill="#0A3F47" />
    <g fill="none" stroke="#2C7F88" strokeWidth="4">
      <ellipse cx="210" cy="164" rx="62" ry="134" />
      <path d="M76 164h268M94 98h232M94 230h232" />
    </g>
    <path
      d={`M${edgePoints.map((point) => point.join(" ")).join("L")}`}
      fill="none"
      stroke="#FFC933"
      strokeWidth="4"
      strokeDasharray="2 11"
      strokeLinecap="round"
      className="dsh"
    />
    {edgePoints.map(([x, y]) => (
      <g key={`${x}-${y}`}>
        <circle cx={x} cy={y} r="21" fill="#fff" />
        <circle cx={x} cy={y} r="9" fill="#0C808D" />
      </g>
    ))}
  </svg>
);

export const MicroFrontendsArt = () => (
  <svg viewBox="0 0 420 330" width="100%" role="img" aria-label="One screen made of separate pieces, with one being swapped">
    <rect x="34" y="34" width="352" height="262" rx="26" fill="#14141a" />
    {["#FF7FA3", "#FFC933", "#7BD69C"].map((color, index) => (
      <circle key={color} cx={62 + index * 22} cy="60" r="7" fill={color} />
    ))}
    <rect x="50" y="84" width="96" height="196" rx="15" fill="#8CBBFF" />
    <rect x="156" y="84" width="214" height="66" rx="15" fill="#fff" />
    <rect x="156" y="160" width="102" height="120" rx="15" fill="#5FC4C9" />
    <rect x="268" y="160" width="102" height="120" rx="15" fill="none" stroke="#6d6d7c" strokeWidth="4" strokeDasharray="10 9" />
    <g className="bob">
      <rect x="286" y="182" width="112" height="122" rx="17" fill="#FFC933" />
      <path d="M304 212h50M304 234h74" stroke="#14141a" strokeWidth="9" strokeLinecap="round" />
    </g>
    <path d="M70 116h56M70 140h38M176 117h92" stroke="#14141a" strokeWidth="9" strokeLinecap="round" opacity=".75" />
  </svg>
);
