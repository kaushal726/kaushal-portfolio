import Part from "./Part";

export const SearchBoxArt = () => (
  <svg viewBox="0 0 420 330" width="100%" role="img" aria-label="A search box finding one row in a list">
    <rect x="50" y="42" width="320" height="66" rx="33" fill="#fff" />
    <circle cx="88" cy="73" r="12" fill="none" stroke="#14141a" strokeWidth="7" />
    <path d="m97 82 11 11" stroke="#14141a" strokeWidth="7" strokeLinecap="round" />
    <Part move="draw">
      <path d="M130 75h96" pathLength="1" stroke="#14141a" strokeWidth="10" strokeLinecap="round" />
    </Part>
    <Part move="rise" order={3}>
      <rect x="62" y="132" width="296" height="46" rx="14" fill="#fff" opacity="0.6" />
      <path d="M86 155h92" stroke="#5c5c66" strokeWidth="9" strokeLinecap="round" />
    </Part>
    <Part move="rise" order={4}>
      <rect x="62" y="248" width="296" height="46" rx="14" fill="#fff" opacity="0.6" />
      <path d="M86 271h70" stroke="#5c5c66" strokeWidth="9" strokeLinecap="round" />
    </Part>
    <Part move="seek" order={4}>
      <rect x="38" y="190" width="344" height="46" rx="14" fill="#14141a" />
      <path d="M66 213h130" stroke="#FFC933" strokeWidth="9" strokeLinecap="round" />
    </Part>
    <Part move="pop" order={14}>
      <path
        d="m338 212 9 9 16-18"
        fill="none"
        stroke="#7BD69C"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Part>
  </svg>
);

export const StackArt = () => (
  <svg viewBox="0 0 420 330" width="100%" role="img" aria-label="A screen, an API and a database, one above the other">
    <Part move="draw" order={3}>
      <path d="M210 254v-28" pathLength="1" stroke="#861B40" strokeWidth="7" strokeLinecap="round" />
    </Part>
    <Part move="draw" order={7}>
      <path d="M210 162v-34" pathLength="1" stroke="#861B40" strokeWidth="7" strokeLinecap="round" />
    </Part>
    <Part move="drop" order={9}>
      <g className="bob">
        <rect x="82" y="18" width="256" height="114" rx="20" fill="#fff" />
        <path d="M82 38a20 20 0 0 1 20-20h216a20 20 0 0 1 20 20v10H82z" fill="#0C808D" />
        <path d="M106 72h92M106 96h58" stroke="#d6d6de" strokeWidth="9" strokeLinecap="round" />
        <rect x="236" y="70" width="78" height="38" rx="13" fill="#FFC933" />
      </g>
    </Part>
    <Part move="pop" order={5}>
      <rect x="82" y="160" width="256" height="68" rx="20" fill="#14141a" />
      <path d="m122 180-14 14 14 14M146 180l14 14-14 14" fill="none" stroke="#5FC4C9" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M190 194h112" stroke="#6d6d7c" strokeWidth="9" strokeLinecap="round" />
    </Part>
    <Part move="rise">
      <path d="M132 264v30a78 18 0 0 0 156 0v-30z" fill="#861B40" />
      <ellipse cx="210" cy="264" rx="78" ry="18" fill="#fff" />
    </Part>
  </svg>
);

const STARS = [
  [70, 60, 4],
  [150, 34, 3],
  [222, 72, 4],
  [48, 130, 3],
  [378, 150, 3],
];

const CODE = [
  ["M126 152h54", "#FFC933"],
  ["M194 152h70", "#fff"],
  ["M146 178h92", "#fff"],
  ["M146 204h40", "#FFB0C6"],
  ["M200 204h62", "#fff"],
  ["M126 230h26", "#FFC933"],
];

export const NightLaptopArt = () => (
  <svg viewBox="0 0 420 330" width="100%" role="img" aria-label="A laptop lit by the moon">
    <Part move="rise">
      <circle cx="318" cy="78" r="44" fill="#FFC933" />
      <circle cx="337" cy="64" r="38" fill="#2A2350" />
    </Part>
    {STARS.map(([x, y, r], index) => (
      <Part key={x} move="pop" order={index + 2}>
        <circle cx={x} cy={y} r={r} fill="#fff" />
      </Part>
    ))}
    <rect x="92" y="112" width="236" height="152" rx="18" fill="#14141a" />
    <rect x="106" y="126" width="208" height="124" rx="8" fill="#0C808D" />
    {CODE.map(([d, color], index) => (
      <Part key={d} move="draw" order={index * 2 + 4}>
        <path d={d} pathLength="1" stroke={color} strokeWidth="9" strokeLinecap="round" />
      </Part>
    ))}
    <path className="crt" d="M168 222v16" stroke="#fff" strokeWidth="7" />
    <path d="M58 264h304l-14 22a14 14 0 0 1-12 7H84a14 14 0 0 1-12-7z" fill="#8C84B8" />
  </svg>
);
