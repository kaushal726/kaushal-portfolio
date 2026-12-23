import { MapLayersArt } from "../components/illustrations/architectures";
import { NightLaptopArt, SearchBoxArt, StackArt } from "../components/illustrations/road";
import {
  DataModelArt,
  FullStackArt,
  InterfaceArt,
  ShippingArt,
} from "../components/illustrations/services";

// Now, before, and what that means for whoever is reading. Only facts the roles below back up.
export const bio =
  "I’m a full-stack developer at Zillout. I build the React and TypeScript screens, the Spring Boot APIs behind them, and the database changes underneath.";

export const background =
  "Before that, I spent three years at MapmyIndia, building React micro-frontends and the microservices alongside them.";

export const roleLine = "Full-stack and DevOps developer, now exploring AI engineering";

export const offer = "I also work in DevOps, so I can take a feature from the database schema to production.";

export const exploring = "Right now I’m learning and exploring AI engineering.";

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

export const services = [
  {
    title: "Full-stack development",
    text: "From the database schema and the API to the screen someone taps.",
    color: "#CDEDEE",
    Art: FullStackArt,
  },
  {
    title: "APIs and data modelling",
    text: "Clean, indexed schemas and authenticated endpoints that hold up as a business grows.",
    color: "#D8E8FF",
    Art: DataModelArt,
  },
  {
    title: "Interface engineering",
    text: "React screens that are easy to use, easy to read, and careful with motion.",
    color: "#FFEDB3",
    Art: InterfaceArt,
  },
  {
    title: "DevOps and shipping",
    text: "Getting a build live and keeping it live, then the fixing and polishing that comes after.",
    color: "#D6F2DF",
    Art: ShippingArt,
  },
];

// `from` and `to` are months since January 2022.
export const roles = [
  {
    company: "MapmyIndia",
    title: "Software Associate",
    dates: "2022 to 2025",
    from: 0,
    to: 37,
    color: "#2F7DE1",
    tint: "#BCD6FF",
    text: "React micro-frontends: each feature was its own small app that plugged into one host, so it could change without touching the rest. Behind them sat microservices with REST APIs, each doing one job.",
    stack: ["React", "JavaScript", "Micro-frontends", "Microservices", "REST APIs"],
  },
  {
    company: "Zillout",
    title: "Software Developer",
    dates: "2025 to now",
    from: 37,
    to: 60,
    color: "#0C808D",
    tint: "#BCE6E8",
    text: "The whole stack: React and TypeScript apps in front, a Spring Boot API and PostgreSQL behind. The web apps share one component library in a monorepo, and database changes ship as versioned migrations. I also built an offline mode, where devices sync with each other over WebRTC.",
    stack: ["React", "TypeScript", "Chakra UI", "React Query", "Java", "Spring Boot", "PostgreSQL", "Liquibase", "WebRTC"],
  },
];

export const road = [
  {
    when: "2022",
    title: "It began with a search box",
    text: "An internship at Bright Code, and one React component that had to filter, search and sort without fuss.",
    color: "#FFE07A",
    Art: SearchBoxArt,
  },
  {
    when: "2022 to 2025",
    title: "Then I helped India find its way",
    text: "Three years at MapmyIndia, splitting big map screens into small React apps, with microservices behind them.",
    color: "#A9CBFF",
    Art: MapLayersArt,
  },
  {
    when: "2025 to now",
    title: "Now I work on the whole stack",
    text: "At Zillout, from the database to the last button, including devices that keep each other in sync when the internet drops.",
    color: "#FFB0C6",
    Art: StackArt,
  },
  {
    when: "After hours",
    title: "And evenings are for my own ideas",
    text: "Things I build for myself, from an empty file to a live link, with every layer mine to decide.",
    color: "#2A2350",
    dark: true,
    Art: NightLaptopArt,
  },
];
