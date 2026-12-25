import desk from "../assets/road/desk.jpg";
import map from "../assets/road/map.jpg";
import night from "../assets/road/night.jpg";
import venue from "../assets/road/venue.jpg";

// The systems come first. Never “I built…”, and never when he moved from one company to the next.
export const bio =
  "Offline check-in over WebRTC. Entry QRs that keep changing. Micro-frontends, microservices and a modular monolith. This is the kind of work I like most.";

export const work =
  "At Zillout it is React, Java and Spring Boot across five apps, from POS and split billing to seat maps. At MapmyIndia it was React and Angular, for maps and an AI vision app. After hours it is Cloudflare Workers, local-first apps and AI.";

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
    text: "Offline check-in, dynamic QR, split billing and seat maps, in React and Spring Boot.",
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
