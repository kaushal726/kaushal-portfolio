/** Two notes from the wall, one with a face and one with a line of writing */
export const NotesArt = () => (
  <svg viewBox="0 0 96 72" aria-hidden="true">
    <rect x="46" y="10" width="42" height="42" rx="7" fill="#A9DDE0" transform="rotate(9 67 31)" />
    <path d="m58 27 18 3M57 35l12 2" stroke="#14141A" strokeWidth="3" strokeLinecap="round" />
    <rect x="10" y="14" width="46" height="46" rx="7" fill="#FFD75E" transform="rotate(-7 33 37)" />
    <path
      d="M25 32v.1M39 30v.1M23 42c5 7 15 6 19-2"
      fill="none"
      stroke="#14141A"
      strokeWidth="3.6"
      strokeLinecap="round"
    />
  </svg>
);

/** A sheet of paper with a heading and a few lines */
export const ResumeArt = () => (
  <svg viewBox="0 0 96 72" aria-hidden="true">
    <rect x="34" y="6" width="46" height="60" rx="8" fill="#fff" transform="rotate(6 57 36)" />
    <circle cx="48" cy="21" r="5.5" fill="#0C808D" />
    <path d="m59 20 12 1.300" stroke="#14141A" strokeWidth="3.6" strokeLinecap="round" />
    <path d="m44 35 25 2.600M43 43.500l25 2.600M42 52l15 1.600" stroke="#B9D3EE" strokeWidth="3.6" strokeLinecap="round" />
  </svg>
);
