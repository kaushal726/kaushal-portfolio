import { photos } from "./photos";

// Patterns Kaushal has really built with. `text` is how it works, `part` is what he did in it.
// No project, client or employer names here.
export const architectures = [
  {
    name: "Modular monolith",
    tagline: "One backend, clear module borders",
    text: "Bills, stock, customers and staff are separate modules behind one auth check. A sale that touches more than one collection is saved in a single MongoDB transaction.",
    part: "the whole backend: routes, services, data models and security.",
    stack: ["Node.js", "Express", "MongoDB"],
    photo: photos.monolith,
  },
  {
    name: "Multi-tenant",
    tagline: "Many shops, one database",
    text: "Every record carries a shop id, and the indexes start with it. The id comes from the signed JWT, never from what the browser sends.",
    part: "the data model, the indexes and the login check.",
    stack: ["JWT", "MongoDB", "SQL"],
    photo: photos.tenants,
  },
  {
    name: "Monorepo",
    tagline: "Many apps, one shared library",
    text: "Separate web apps sit side by side in one repository and import the same components, hooks and types.",
    part: "moving screens out of the old site, and many of the shared components.",
    stack: ["React", "TypeScript", "Workspaces"],
    photo: photos.monorepo,
  },
  {
    name: "Offline sync",
    tagline: "Check-in over WebRTC",
    text: "Staff devices find each other over WebSocket, then talk directly over WebRTC. Bookings wait in IndexedDB and go to the server later.",
    part: "the device connections, the storage on each device, the service worker and the sync.",
    stack: ["WebRTC", "WebSocket", "IndexedDB"],
    photo: photos.offline,
  },
  {
    name: "Local-first",
    tagline: "An outbox on the phone",
    text: "Every change is saved in IndexedDB and added to an outbox. Sync sends the outbox, then pulls what changed. If two devices edited the same record, the newer one wins.",
    part: "all of it, from the storage to the sync engine.",
    stack: ["IndexedDB", "Service worker", "PWA"],
    photo: photos.local,
  },
  {
    name: "Serverless at the edge",
    tagline: "Workers, D1 and cron",
    text: "APIs run on Cloudflare Workers with D1 as the database. A cron trigger checks every five minutes and sends web push reminders.",
    part: "the APIs, the tables and the deploys.",
    stack: ["Cloudflare Workers", "SQL", "Web push"],
    photo: photos.edge,
  },
  {
    name: "Micro-frontends",
    tagline: "Plugins inside one host app",
    text: "Each map feature is its own React app, loaded into the host screen as a plugin.",
    part: "the map plugins, the layers and the new interface.",
    stack: ["React", "JavaScript"],
    photo: photos.frontends,
  },
  {
    name: "Microservices",
    tagline: "One job, one service",
    text: "Small services behind the maps and the analytics. Each one does a single job and has its own REST API.",
    part: "some of these services, and more than 50 fixes in the plugins and analytics.",
    stack: ["REST APIs", "Microservices"],
    photo: photos.services,
  },
];
