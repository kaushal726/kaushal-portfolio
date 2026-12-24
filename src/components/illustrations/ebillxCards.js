const TEXT = { fontFamily: "Gabarito", fontWeight: "700" };
const FRAME = { viewBox: "0 0 360 220", width: "100%", "aria-hidden": "true" };

const billLines = [
  ["Items", "₹1,500"],
  ["GST 5%", "₹75"],
  ["Paid", "₹575"],
];

/** A printed bill, sliding out of the bottom of the drawing. */
export const BillArt = () => (
  <svg {...FRAME}>
    <g transform="rotate(-5 180 130)">
      <path d="M92 18h176v220H92z" fill="#fff" />
      <path d="m92 19 11-13 11 13 11-13 11 13 11-13 11 13 11-13 11 13 11-13 11 13 11-13 11 13 11-13 11 13 11-13 11 13z" fill="#fff" />
      {billLines.map(([label, amount], index) => (
        <g key={label} fontSize="19" {...TEXT}>
          <text x="112" y={56 + index * 31} fill="#7b6a35">
            {label}
          </text>
          <text x="248" y={56 + index * 31} textAnchor="end" fill="#14141a">
            {amount}
          </text>
        </g>
      ))}
      <path d="M112 136h136" stroke="#d9ccA0" strokeWidth="3" strokeDasharray="7 7" />
      <rect x="104" y="150" width="152" height="50" rx="14" fill="#14141a" />
      <text x="120" y="182" fontSize="21" fill="#fff" {...TEXT}>
        Due
      </text>
      <text x="240" y="182" textAnchor="end" fontSize="24" fill="#FFC933" {...TEXT}>
        ₹1,000
      </text>
    </g>
  </svg>
);

const savedTogether = ["Bill", "Stock", "Dues", "History"];

/** Four records held by one band. */
export const TogetherArt = () => (
  <svg {...FRAME}>
    {savedTogether.map((label, index) => (
      <g key={label} transform={`translate(${44 + (index % 2) * 140} ${20 + Math.floor(index / 2) * 94})`}>
        <rect width="132" height="86" rx="20" fill={index % 3 ? "#fff" : "#0E3C7D"} />
        <text x="66" y="52" textAnchor="middle" fontSize="24" fill={index % 3 ? "#0E3C7D" : "#fff"} {...TEXT}>
          {label}
        </text>
      </g>
    ))}
    <circle cx="180" cy="110" r="40" fill="#FFC933" strokeWidth="9" style={{ stroke: "var(--sand)" }} />
    <path d="m162 111 13 13 24-27" fill="none" stroke="#14141a" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const shops = [
  { x: 22, awning: "#6B4BD8" },
  { x: 134, awning: "#D3436B" },
  { x: 246, awning: "#0C808D" },
];

/** Three shops, each with its own locked door. */
export const ShopsArt = () => (
  <svg {...FRAME}>
    {shops.map(({ x, awning }) => (
      <g key={awning} transform={`translate(${x} 34)`}>
        <rect x="4" y="30" width="84" height="146" rx="10" fill="#fff" />
        <path d="M0 14A14 14 0 0 1 14 0h64a14 14 0 0 1 14 14v36a11.500 11.500 0 0 1-23 0 11.500 11.500 0 0 1-23 0 11.500 11.500 0 0 1-23 0 11.500 11.500 0 0 1-23 0z" fill={awning} />
        <path d="M34 112v-9a12 12 0 0 1 24 0v9" fill="none" stroke="#14141a" strokeWidth="7" />
        <rect x="25" y="110" width="42" height="36" rx="10" fill="#14141a" />
        <circle cx="46" cy="128" r="5" fill="#fff" />
      </g>
    ))}
  </svg>
);

/** A password box in front of a shield. */
export const ShieldArt = () => (
  <svg {...FRAME}>
    <path d="M180 8c26 18 52 26 82 28v62c0 50-32 84-82 108-50-24-82-58-82-108V36c30-2 56-10 82-28z" fill="#861B40" />
    <path d="M180 8c26 18 52 26 82 28v62c0 50-32 84-82 108z" fill="#A82B55" />
    <rect x="52" y="78" width="256" height="66" rx="22" fill="#fff" />
    {[0, 1, 2, 3, 4].map((dot) => (
      <circle key={dot} cx={88 + dot * 28} cy="111" r="8.500" fill="#14141a" />
    ))}
    <rect x="244" y="90" width="50" height="42" rx="14" fill="#1F8F4E" />
    <path d="m258 111 8 8 14-16" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Everything a bill needs, packed in one open box. */
export const OneBoxArt = () => (
  <svg {...FRAME}>
    <rect x="96" y="38" width="62" height="90" rx="14" fill="#FFC933" transform="rotate(-9 127 83)" />
    <circle cx="188" cy="62" r="37" fill="#fff" />
    <rect x="212" y="46" width="60" height="84" rx="14" fill="#D3436B" transform="rotate(10 242 88)" />
    <path d="m70 100 110 26 110-26v74a16 16 0 0 1-12 15.500l-98 24.500-98-24.500A16 16 0 0 1 70 174z" fill="#0A3F47" />
    <path d="m180 126 110-26v74a16 16 0 0 1-12 15.500L180 214z" fill="#0C808D" />
    <path d="M70 100 36 124l108 27 36-25zM290 100l34 24-108 27-36-25z" fill="#5FC4C9" />
  </svg>
);

const growth = [46, 78, 112, 150];

/** Bars that climb, with the next one already drawn in. */
export const GrowthArt = () => (
  <svg {...FRAME}>
    {growth.map((height, index) => (
      <rect key={height} x={26 + index * 63} y={206 - height} width="51" height={height} rx="14" fill={index === 3 ? "#14141a" : "#0F5130"} />
    ))}
    <rect x="280" y="18" width="51" height="186" rx="14" fill="none" stroke="#0F5130" strokeWidth="5" strokeDasharray="12 10" />
    <path d="M40 128C100 112 150 88 206 34" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
    <path d="m178 30 32-1 1 31" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
