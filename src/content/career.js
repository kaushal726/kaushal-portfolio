// `*words*` get a highlighter mark, for people who only skim. `story` is for the work that goes deepest.
const offlineCheckIn = {
  title: "Check-in that works without internet",
  short: "Offline",
  photo: "offline",
  story: {
    problem: "When a venue’s *internet goes down*, guests are still waiting at the gate.",
    decision:
      "One staff device keeps the list and the others talk to it directly over *WebRTC*. On their own, two phones could let the same guest in twice.",
    failure:
      "A lost connection is tried again every few seconds. A booking waits in a queue until *the server has saved it*.",
  },
  stack: ["WebRTC", "WebSocket", "IndexedDB", "Service worker"],
};

const changingQr = {
  title: "A ticket that a screenshot can’t copy",
  short: "Dynamic QR",
  demo: "qr",
  story: {
    problem: "A normal entry QR is only a picture. *One screenshot*, and a friend can use the same ticket.",
    decision:
      "The phone makes a new code by itself every few seconds. Asking the server for each one would need signal, and this *works without it*.",
    failure: "An *old code is refused* at the gate. Bookings from before the change still open with the code they had.",
  },
  stack: ["Java", "Spring Boot", "React", "TypeScript"],
};

const peakHours = {
  title: "Hundreds of queries, now one",
  short: "High load",
  demo: "queries",
  story: {
    problem:
      "At *peak hours* the bookings list asked the database for every guest separately, and two people could change one bill together.",
    decision:
      "*One query* reads all the guests. A row lock holds only the bill being changed, so every other table keeps working.",
    failure: "If two people save at once, the second one waits. *No two bills* get the same number.",
  },
  stack: ["Java", "Spring Boot", "PostgreSQL"],
};

// Home shows these with a moving picture (pages/home/MainWork.js), and they come first in the work at Zillout.
export const mainWork = [offlineCheckIn, changingQr, peakHours];

// Where Kaushal has worked and what he built there. Each has one of: a `clip`, a film of the real thing (content/clips.js),
// a `photo` that explains it (content/photos.js), or a `demo` to play with (pages/about/work).
// Newest first. `tone` is the colour of the company's poster (styles/career.css).
export const jobs = [
  {
    company: "Zillout",
    tone: "peacock",
    title: "Software Engineer",
    dates: "2025 to now",
    text: "Events, tables, entry and billing for pubs and venues. Front end and back end, across all five apps.",
    // Whole parts of the product, never one feature of a part: moving a table or splitting a bill belongs to the POS.
    builds: [
      ...mainWork,
      {
        title: "Event management",
        short: "Events",
        clip: "event",
        text: "An event with its passes, tables, prices and terms, created new or copied from an earlier one. A festival runs on *one pass that is scanned every night*.",
        stack: ["React", "TypeScript", "Java", "Spring Boot"],
      },
      {
        title: "Table management",
        short: "Tables",
        clip: "booking",
        text: "Each venue has its own floor plan, with sections, time slots and prices by table or by guest. Guests and staff use *the same plan*.",
        stack: ["React", "SVG", "Spring Boot", "PostgreSQL"],
      },
      {
        title: "POS and billing",
        short: "POS",
        clip: "pos",
        text: "*Everything that happens at a table*: orders, kitchen and bar tickets, changing tables, cover money, split bills, payments and the day’s report.",
        stack: ["React", "TypeScript", "Spring Boot", "PostgreSQL"],
      },
      {
        title: "Database migrations",
        short: "Migrations",
        demo: "migration",
        text: "*Around fifty database changes* so far: new tables, columns and indexes, each one a Liquibase changeset that runs the same way on every server. Old data sometimes has to move to the new design too.",
        stack: ["Liquibase", "PostgreSQL", "Spring Boot"],
      },
      {
        title: "Files, caching and background jobs",
        short: "Infra",
        photo: "edge",
        text: "Photos and videos sit on S3 and reach people through CloudFront. When a venue changes a picture, *the old copy is cleared from the cache*. Video thumbnails are made in the background.",
        stack: ["AWS S3", "CloudFront", "Spring Boot"],
      },
      {
        title: "Many web apps, one shared library",
        short: "Micro-frontends",
        photo: "monorepo",
        text: "The website became separate apps in one repository, with *one shared library*. My part was moving screens across and many of the shared components.",
        stack: ["Micro-frontends", "Monorepo", "React"],
      },
      {
        title: "Reports and analytics",
        short: "Analytics",
        clip: "analytics",
        text: "*Who came, when it got busy and what sold*. Chakra UI screens over SQL reports, plus work on how quickly they load.",
        stack: ["React", "Chakra UI", "SQL"],
      },
      {
        title: "Marketing campaigns",
        short: "Marketing",
        demo: "marketing",
        text: "A venue picks who should hear from it and the message goes out to them. The work here was the screens and their speed.",
        stack: ["React", "Chakra UI", "Spring Boot"],
      },
    ],
  },
  {
    company: "MapmyIndia",
    tone: "night",
    title: "Software Associate",
    dates: "2022 to 2025",
    text: "Maps, an AI vision app and geospatial tools, in React and Angular, with microservices behind them.",
    builds: [
      {
        title: "AI that finds things in a picture",
        short: "AI vision",
        clip: "vision",
        text: "An AI vision app. A model looks at a camera image and marks vehicles, number plates and road signs.",
        stack: ["Computer vision", "React", "REST APIs"],
      },
      {
        title: "Drawing labels on a picture",
        short: "Annotations",
        demo: "annotate",
        text: "A platform for marking things in images and videos. People draw a box, give it a name, and the picture is ready to be studied.",
        stack: ["React", "JavaScript", "Computer vision"],
      },
      {
        title: "Two pictures, side by side",
        short: "Compare view",
        demo: "compare",
        text: "For checking what changed between two images or videos, and for looking at what the AI found in each.",
        stack: ["React", "JavaScript"],
      },
      {
        title: "The new look of mGIS 5.0",
        short: "mGIS 5.0",
        demo: "mgis",
        text: "The new interface for mGIS 5.0, cleaner to use and made of separate parts.",
        stack: ["React", "Micro-frontends", "JavaScript"],
      },
      {
        title: "Map plugins and layers",
        short: "Map plugins",
        clip: "map",
        text: "Plugins for the maps. Roads, places and satellite images come from different sources and line up as layers on one map.",
        stack: ["Geospatial", "Maps", "React"],
      },
      {
        title: "Big screens, split into small apps",
        short: "Micro-frontends",
        demo: "screen",
        text: "Each feature is its own React app that plugs into the main one.",
        stack: ["Micro-frontends", "React", "JavaScript"],
      },
      {
        title: "Microservices behind the maps",
        short: "Microservices",
        demo: "services",
        text: "Small services with REST APIs, and each one has a single job.",
        stack: ["Microservices", "REST APIs"],
      },
      {
        title: "Project boards and their numbers",
        short: "Projects",
        demo: "board",
        text: "Project management and analytics modules that show what is done and what is stuck.",
        stack: ["React", "REST APIs"],
      },
      {
        title: "More than 50 bugs, fixed",
        short: "50+ bugs",
        demo: "bugs",
        text: "Fixes across the map plugins and the analytics.",
        stack: ["Debugging", "React", "REST APIs"],
      },
    ],
  },
  {
    company: "Bright Code",
    tone: "slate",
    title: "Software Engineer Intern",
    dates: "2022",
    text: "Where it began: an internship, and one React component.",
    builds: [
      {
        title: "One list, three ways to narrow it",
        short: "Search and sort",
        demo: "filter",
        text: "A React component that searches, filters and sorts a long list without reloading the page.",
        stack: ["React", "JavaScript"],
      },
    ],
  },
];
