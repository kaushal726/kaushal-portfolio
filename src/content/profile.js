import desk from "../assets/road/desk.jpg";
import map from "../assets/road/map.jpg";
import night from "../assets/road/night.jpg";
import venue from "../assets/road/venue.jpg";

// Now, before, and what that means for whoever is reading. Only facts the roles below back up.
export const bio =
  "I’m a full-stack developer at Zillout. I build the React and TypeScript screens, the Spring Boot APIs behind them, and the database changes underneath.";

export const background =
  "Before that, I spent three years at MapmyIndia, building React micro-frontends and the microservices alongside them.";

export const roleLine = "Full-stack and DevOps developer, AI engineering enthusiast";

export const offer = "I also work in DevOps, so I can take a feature from the database schema to production.";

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
    title: "It began with a search box",
    text: "An internship at Bright Code, and one React component that had to filter, search and sort without fuss.",
    photo: desk,
    alt: "A laptop, a notebook and tea on a desk in the morning",
  },
  {
    when: "2022 to 2025",
    title: "Then I helped India find its way",
    text: "Three years at MapmyIndia, splitting big map screens into small React apps, with microservices behind them.",
    photo: map,
    alt: "The Mappls map of Kolkata",
  },
  {
    when: "2025 to now",
    title: "Now I work on the whole stack",
    text: "At Zillout, from the database to the last button, including devices that keep each other in sync when the internet drops.",
    photo: venue,
    alt: "A venue's floor plan in the Zillout booking page",
  },
  {
    when: "After hours",
    title: "And evenings are for my own ideas",
    text: "Things I build for myself, from an empty file to a live link, with every layer mine to decide.",
    dark: true,
    photo: night,
    alt: "A laptop on a desk at night, with city lights outside",
  },
];
