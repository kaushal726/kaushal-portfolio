import Part from "./Part";

export const MonorepoArt = () => (
  <svg viewBox="0 0 420 330" width="100%" role="img" aria-label="Three websites sitting on one shared package">
    <path
      d="M34 74a22 22 0 0 1 22-22h86l24 26h198a22 22 0 0 1 22 22v176a22 22 0 0 1-22 22H56a22 22 0 0 1-22-22z"
      fill="#0A3F47"
    />
    <g>
      <rect x="62" y="104" width="88" height="82" rx="12" fill="#fff" />
      <path d="M62 116a12 12 0 0 1 12-12h64a12 12 0 0 1 12 12v8H62z" fill="#0C808D" />
      <path d="M76 144h42M76 160h60" stroke="#d6d6de" strokeWidth="7" strokeLinecap="round" />
      <path d="M106 186v30" stroke="#FFC933" strokeWidth="6" />
      <rect x="166" y="104" width="88" height="82" rx="12" fill="#fff" />
      <path d="M166 116a12 12 0 0 1 12-12h64a12 12 0 0 1 12 12v8H166z" fill="#2F6BE8" />
      <path d="M180 144h42M180 160h60" stroke="#d6d6de" strokeWidth="7" strokeLinecap="round" />
      <path d="M210 186v30" stroke="#FFC933" strokeWidth="6" />
      <rect x="270" y="104" width="88" height="82" rx="12" fill="#fff" />
      <path d="M270 116a12 12 0 0 1 12-12h64a12 12 0 0 1 12 12v8H270z" fill="#1F8F4E" />
      <path d="M284 144h42M284 160h60" stroke="#d6d6de" strokeWidth="7" strokeLinecap="round" />
      <path d="M314 186v30" stroke="#FFC933" strokeWidth="6" />
    </g>
    <g className="bob">
      <rect x="62" y="216" width="296" height="56" rx="16" fill="#FFC933" />
      <text
        x="210"
        y="251"
        textAnchor="middle"
        fontFamily="Gabarito"
        fontWeight="700"
        fontSize="22"
        fill="#14141a"
      >shared components</text>
    </g>
  </svg>
);

export const OfflineSyncArt = () => (
  <svg
    viewBox="0 0 420 330"
    width="100%"
    role="img"
    aria-label="Two devices talking directly while the internet is down"
  >
    <g fill="#fff">
      <path d="M150 104a34 34 0 0 1 32-46 44 44 0 0 1 82 6 30 30 0 0 1 4 60H164a24 24 0 0 1-14-20z" />
    </g>
    <path d="M150 134 272 44" stroke="#0C808D" strokeWidth="10" strokeLinecap="round" />
    <path
      d="M112 200C150 160 270 160 308 200"
      fill="none"
      stroke="#14141a"
      strokeWidth="5"
      strokeDasharray="2 14"
      strokeLinecap="round"
      className="dsh"
    />
    <g>
      <rect x="36" y="172" width="120" height="124" rx="20" fill="#14141a" />
      <rect x="48" y="184" width="96" height="100" rx="11" fill="#fff" />
      <path d="M62 206h50M62 226h66" stroke="#dcdce3" strokeWidth="8" strokeLinecap="round" />
      <rect x="60" y="246" width="72" height="24" rx="8" fill="#1F8F4E" />
    </g>
    <g>
      <rect x="264" y="172" width="120" height="124" rx="20" fill="#14141a" />
      <rect x="276" y="184" width="96" height="100" rx="11" fill="#fff" />
      <path d="M290 206h50M290 226h66" stroke="#dcdce3" strokeWidth="8" strokeLinecap="round" />
      <rect x="288" y="246" width="72" height="24" rx="8" fill="#1F8F4E" />
    </g>
  </svg>
);

export const MapLayersArt = () => (
  <svg viewBox="0 0 420 330" width="100%" role="img" aria-label="Three stacked map layers with a pin on top">
    <g strokeLinejoin="round">
      <Part move="drop">
        <path d="m210 176 160 62-160 62L50 238z" fill="#0E3C7D" />
      </Part>
      <Part move="drop" order={2}>
        <path d="m210 136 160 62-160 62L50 198z" fill="#2F7DE1" />
        <path d="m90 198 80-31 160 62-40 15.500z" fill="#8CBBFF" />
      </Part>
      <Part move="drop" order={4}>
        <path d="m210 96 160 62-160 62L50 158z" fill="#fff" />
        <path
          d="m106 158 208 0M158 138l104 41M158 178l104-41"
          stroke="#c4d8f5"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path d="m70 158 70-27 42 16-70 27z" fill="#BFE8CC" />
      </Part>
    </g>
    <Part move="drop" order={7}>
      <ellipse cx="226" cy="156" rx="22" ry="8" fill="#0E3C7D" opacity=".3" />
      <g className="bob">
        <path d="M226 154c-26-32-38-47-38-65a38 38 0 0 1 76 0c0 18-12 33-38 65z" fill="#0C808D" />
        <circle cx="226" cy="88" r="14" fill="#fff" />
      </g>
    </Part>
  </svg>
);

export const MicroservicesArt = () => (
  <svg
    viewBox="0 0 420 330"
    width="100%"
    role="img"
    aria-label="One gateway in front of four small services, each with its own store"
  >
    <g stroke="#861B40" strokeWidth="5" fill="none">
      <path d="M210 92v36M66 160v-14a18 18 0 0 1 18-18h252a18 18 0 0 1 18 18v14M162 160v-32M258 160v-32" />
    </g>
    <rect x="130" y="34" width="160" height="58" rx="18" fill="#14141a" />
    <text x="210" y="70" textAnchor="middle" fontFamily="Gabarito" fontWeight="700" fontSize="22" fill="#fff">Gateway</text>
    <rect x="24" y="160" width="84" height="66" rx="16" fill="#fff" />
    <circle cx="66" cy="193" r="14" fill="#0C808D" />
    <path d="M66 226v18" stroke="#861B40" strokeWidth="5" />
    <path d="M40 256v26c0 6 12 10 26 10s26-4 26-10v-26" fill="#0C808D" />
    <ellipse cx="66" cy="256" rx="26" ry="10" fill="#fff" />
    <rect x="120" y="160" width="84" height="66" rx="16" fill="#fff" />
    <circle cx="162" cy="193" r="14" fill="#2F6BE8" />
    <path d="M162 226v18" stroke="#861B40" strokeWidth="5" />
    <path d="M136 256v26c0 6 12 10 26 10s26-4 26-10v-26" fill="#2F6BE8" />
    <ellipse cx="162" cy="256" rx="26" ry="10" fill="#fff" />
    <rect x="216" y="160" width="84" height="66" rx="16" fill="#fff" />
    <circle cx="258" cy="193" r="14" fill="#1F8F4E" />
    <path d="M258 226v18" stroke="#861B40" strokeWidth="5" />
    <path d="M232 256v26c0 6 12 10 26 10s26-4 26-10v-26" fill="#1F8F4E" />
    <ellipse cx="258" cy="256" rx="26" ry="10" fill="#fff" />
    <rect x="312" y="160" width="84" height="66" rx="16" fill="#fff" />
    <circle cx="354" cy="193" r="14" fill="#FFC933" />
    <path d="M354 226v18" stroke="#861B40" strokeWidth="5" />
    <path d="M328 256v26c0 6 12 10 26 10s26-4 26-10v-26" fill="#FFC933" />
    <ellipse cx="354" cy="256" rx="26" ry="10" fill="#fff" />
  </svg>
);
