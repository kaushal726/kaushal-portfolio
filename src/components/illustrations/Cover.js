// Flat pictures for the top of an article, on a 640 by 360 grid. `ink` is true when dark text reads well on it.
const drawings = {
  bill: {
    label: "A bill",
    ink: false,
    drawing: (
      <>
        <rect width="640" height="360" fill="#0F6B45" />
        <circle cx="520" cy="60" r="150" fill="#1F9A63" />
        <g transform="rotate(-7 300 190)">
          <path d="M190 50h220v262l-22-16-22 16-22-16-22 16-22-16-22 16-22-16-22 16-22-16-22 16z" fill="#fff" />
          <path d="M216 92h110M216 128h70M216 164h90M216 200h60" stroke="#CFE9D8" strokeWidth="12" strokeLinecap="round" />
          <path d="M352 128h34M344 164h42M356 200h30" stroke="#0F6B45" strokeWidth="12" strokeLinecap="round" />
          <rect x="212" y="226" width="176" height="42" rx="10" fill="#FFC933" />
        </g>
        <g transform="translate(456 226)">
          <circle r="56" fill="#FFC933" />
          <path d="m-24 2 17 17 32-36" fill="none" stroke="#14141a" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </>
    ),
  },
  offline: {
    label: "A cloud and a phone",
    ink: false,
    drawing: (
      <>
        <rect width="640" height="360" fill="#2F6BE8" />
        <path d="M0 250c90-40 150 30 260 0s190-60 380-10v120H0z" fill="#1741A6" />
        <g fill="#fff">
          <ellipse cx="190" cy="120" rx="92" ry="44" />
          <circle cx="160" cy="92" r="46" />
          <circle cx="222" cy="86" r="56" />
        </g>
        <path d="M190 184v34M160 184l-12 26M220 184l12 26" stroke="#FFC933" strokeWidth="11" strokeLinecap="round" strokeDasharray="1 20" />
        <g transform="translate(420 96)">
          <rect width="128" height="216" rx="24" fill="#14141a" />
          <rect x="10" y="12" width="108" height="192" rx="15" fill="#fff" />
          <rect x="22" y="30" width="84" height="38" rx="9" fill="#FFC933" />
          <rect x="22" y="78" width="84" height="38" rx="9" fill="#FFC933" />
          <rect x="22" y="126" width="84" height="38" rx="9" fill="#D8E8FF" />
        </g>
      </>
    ),
  },
  type: {
    label: "Letters",
    ink: true,
    drawing: (
      <>
        <rect width="640" height="360" fill="#FFC933" />
        <circle cx="110" cy="310" r="170" fill="#FFDD7A" />
        <text x="66" y="262" fill="#14141a" style={{ font: "800 270px Gabarito, sans-serif" }}>Aa</text>
        <text x="414" y="236" fill="#0A6672" style={{ font: "700 160px 'Kohinoor Devanagari', 'Noto Sans Devanagari', sans-serif" }}>अ</text>
        <path d="M414 288h166" stroke="#14141a" strokeWidth="12" strokeLinecap="round" />
      </>
    ),
  },
  index: {
    label: "An index",
    ink: false,
    drawing: (
      <>
        <rect width="640" height="360" fill="#06343C" />
        <g fill="#0C808D">
          <rect x="70" y="70" width="150" height="46" rx="12" />
          <rect x="70" y="130" width="150" height="46" rx="12" opacity=".55" />
          <rect x="70" y="190" width="150" height="46" rx="12" opacity=".55" />
          <rect x="70" y="250" width="150" height="46" rx="12" />
        </g>
        <path d="M220 93c120 0 100 90 210 90M220 273c120 0 100-90 210-90" stroke="#FFC933" strokeWidth="10" fill="none" />
        <circle cx="480" cy="183" r="62" fill="#FFC933" />
        <circle cx="480" cy="183" r="30" fill="none" stroke="#14141a" strokeWidth="11" />
        <path d="m502 206 26 27" stroke="#14141a" strokeWidth="13" strokeLinecap="round" />
      </>
    ),
  },
  summit: {
    label: "A summit",
    ink: true,
    drawing: (
      <>
        <rect width="640" height="360" fill="#FF8FB0" />
        <path d="M0 360 220 150l110 100 120-150 190 260z" fill="#C21F4E" />
        <path d="m450 100 62 85-34 20-28-26-34 24-22-9z" fill="#fff" />
        <path d="M450 100V34" stroke="#14141a" strokeWidth="8" strokeLinecap="round" />
        <path d="M452 34h74l-18 22 18 22h-74z" fill="#FFC933" />
      </>
    ),
  },
  pattern: {
    label: "A pattern",
    ink: true,
    drawing: (
      <>
        <rect width="640" height="360" fill="#BDE7C8" />
        <path d="M0 0h160v180h-160z" fill="#1F8F4E" />
        <circle cx="80" cy="90" r="58" fill="#FFC933" />
        <path d="M160 0h160v180h-160z" fill="#FFC933" />
        <circle cx="240" cy="90" r="58" fill="#0F5130" />
        <path d="M320 0h160v180h-160z" fill="#BDE7C8" />
        <circle cx="400" cy="90" r="58" fill="#1F8F4E" />
        <path d="M480 0h160v180h-160z" fill="#0F5130" />
        <circle cx="560" cy="90" r="58" fill="#BDE7C8" />
        <path d="M0 180h160v180h-160z" fill="#BDE7C8" />
        <circle cx="80" cy="270" r="58" fill="#0C808D" />
        <path d="M160 180h160v180h-160z" fill="#0F5130" />
        <circle cx="240" cy="270" r="58" fill="#FFC933" />
        <path d="M320 180h160v180h-160z" fill="#0C808D" />
        <circle cx="400" cy="270" r="58" fill="#FFFFFF" />
        <path d="M480 180h160v180h-160z" fill="#FFC933" />
        <circle cx="560" cy="270" r="58" fill="#1F8F4E" />
      </>
    ),
  },
};

export const covers = Object.entries(drawings).map(([name, { label }]) => ({ name, label }));

export const isInkCover = (name) => drawings[name].ink;

const Cover = ({ name }) => (
  <svg className="cover" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    {drawings[name].drawing}
  </svg>
);

export default Cover;
