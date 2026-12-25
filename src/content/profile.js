import desk from "../assets/road/desk.webp";
import map from "../assets/road/map.webp";
import night from "../assets/road/night.webp";
import venue from "../assets/road/venue.webp";

// First who he is, then the work, in plain words: no scenes and no stories. Never “I built…”, and never when he moved from one company to the next.
export const bio =
  "I’m a full-stack engineer, working since 2022 across the front end, the back end and the database. Most of my work is on systems that have to *stay fast and correct at peak hours*, so offline sync, heavy load, migrations and clean architecture are a big part of it. I like to stay with a feature *from the first idea to the release*, and the fixes after it.";

export const work =
  "At Zillout I work on event and table management, POS, *offline check-in and dynamic QR*, on the front end and the back end. At MapmyIndia it was maps, microservices and an AI vision app. Outside work I’m *learning AI engineering*, and I keep public notes of what I learn.";

// The same thing in one breath, for phones.
export const shortBio =
  "I work on systems that have to *stay fast and correct at peak hours*, from the screen to the database.";

export const roleLine = "Full-stack and DevOps engineer, AI engineering enthusiast";

export const careerStart = { year: 2022, month: 7, day: 1 }; // months count from 0. Only the time since is shown, never the date

// Three rows that never stop rolling on Home.
export const skillRows = [
  [
    ["React", "atom"],
    ["Angular", "hexagon"],
    ["TypeScript", "code"],
    ["JavaScript", "code"],
    ["Redux", "loop"],
    ["React Query", "loop"],
    ["Tailwind CSS", "brush"],
    ["Chakra UI", "leaf"],
    ["Micro-frontends", "flow"],
    ["Responsive design", "box"],
    ["Accessibility", "check"],
  ],
  [
    ["Java", "cup"],
    ["Spring Boot", "leaf"],
    ["Node.js", "hexagon"],
    ["Express", "plug"],
    ["REST APIs", "flow"],
    ["Microservices", "hexagon"],
    ["WebSocket", "plug"],
    ["WebRTC", "wave"],
    ["JWT auth", "key"],
    ["Encryption", "shield"],
  ],
  [
    ["PostgreSQL", "database"],
    ["MongoDB", "leaf"],
    ["MySQL", "database"],
    ["Docker", "box"],
    ["Git", "git"],
    ["Linux", "code"],
    ["Jest", "check"],
    ["Mocha", "cup"],
    ["Postman", "plug"],
    ["Webpack", "box"],
    ["Figma", "brush"],
    ["Firebase", "leaf"],
  ],
].map((row) => row.map(([name, icon]) => ({ name, icon })));

export const road = [
  {
    when: "2022",
    title: "My first React component",
    text: "An internship at Bright Code, and one React list that searches, filters and sorts.",
    photo: desk,
    alt: "A laptop, a notebook and tea on a desk in the morning",
  },
  {
    when: "2022 to 2025",
    title: "Maps at MapmyIndia",
    text: "Micro-frontends, microservices and an AI vision app, in React and Angular.",
    photo: map,
    alt: "The Mappls map of Kolkata",
  },
  {
    when: "2025 to now",
    title: "Front end and back end at Zillout",
    text: "Event and table management, POS, offline check-in and dynamic QR, in React and Spring Boot.",
    photo: venue,
    alt: "A venue's floor plan in the Zillout booking page",
  },
  {
    when: "After hours",
    title: "My own apps, after work",
    text: "Local-first apps, Cloudflare Workers and a lot of AI.",
    dark: true,
    photo: night,
    alt: "A laptop on a desk at night, with city lights outside",
  },
];
