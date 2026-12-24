import { MicroservicesArt, MonorepoArt, OfflineSyncArt } from "../components/illustrations/architectures";
import {
  EdgeArt,
  LocalFirstArt,
  MicroFrontendsArt,
  ModularMonolithArt,
  MultiTenantArt,
} from "../components/illustrations/patterns";

// Patterns Kaushal has really built with. They describe the approach only: no project, client or employer names here.
export const architectures = [
  {
    name: "Modular monolith",
    tagline: "One service, clear walls inside",
    text: "Each module has its own routes and logic, and all of them sit behind one gate. Things that must agree are saved in one transaction, with no network in between.",
    stack: ["Node.js", "Express", "MongoDB"],
    Art: ModularMonolithArt,
  },
  {
    name: "Multi-tenant",
    tagline: "Many customers, one system",
    text: "Everyone shares one database. The customer’s id comes from the signed login, never from the request, and every lookup checks it.",
    stack: ["JWT", "MongoDB", "SQL"],
    Art: MultiTenantArt,
  },
  {
    name: "Monorepo",
    tagline: "Many apps, one set of parts",
    text: "Several apps live in one repository and share their components, rules and types. Fix a button once and every app gets it.",
    stack: ["React", "TypeScript", "Workspaces"],
    Art: MonorepoArt,
  },
  {
    name: "Offline sync",
    tagline: "Devices talk to each other",
    text: "When the internet drops, devices in the same place keep each other up to date until it returns.",
    stack: ["WebRTC", "WebSocket", "IndexedDB"],
    Art: OfflineSyncArt,
  },
  {
    name: "Local-first",
    tagline: "The phone is the database",
    text: "A change is saved on the device first and waits in an outbox. It syncs later, and when two devices disagree, the newer change wins.",
    stack: ["IndexedDB", "Service worker", "PWA"],
    Art: LocalFirstArt,
  },
  {
    name: "Serverless at the edge",
    tagline: "No server to look after",
    text: "The site and its API ship together and run close to whoever opens them. A timer wakes the code when reminders are due.",
    stack: ["Cloudflare Workers", "SQL", "Web push"],
    Art: EdgeArt,
  },
  {
    name: "Micro-frontends",
    tagline: "One screen, many small apps",
    text: "Each feature is its own small React app that plugs into a host, so it can change without touching the rest of the screen.",
    stack: ["React", "JavaScript"],
    Art: MicroFrontendsArt,
  },
  {
    name: "Microservices",
    tagline: "Small jobs, small services",
    text: "Each service does one job behind a clear API, so one can change or restart while the others carry on.",
    stack: ["REST APIs", "Microservices"],
    Art: MicroservicesArt,
  },
];
