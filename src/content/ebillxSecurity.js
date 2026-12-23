// How e-BillX holds up under attack, read from its backend source. `answer` is the message the API really sends.
export const attacks = [
  {
    name: "Password guessing",
    icon: "key",
    request: "POST /api/auth/login\n{ password: \"eleventh guess\" }",
    answer: "Too many attempts. Please try again later.",
    defence: [
      "10 tries in 15 minutes for each address",
      "Passwords are stored as bcrypt hashes, never as text",
      "A wrong email and a wrong password get the same reply",
    ],
  },
  {
    name: "Code guessing",
    icon: "lookup",
    request: "POST /api/auth/forgot-password/reset\n{ otp: \"123456\" }",
    answer: "Too many incorrect attempts. Please request a new code.",
    defence: [
      "Six digits from a cryptographic random source",
      "Five tries, ten minutes, then the code is dead",
      "A code works once, and a new email takes a minute",
    ],
  },
  {
    name: "A stolen login",
    icon: "person",
    request: "// a script injected into the page\ndocument.cookie",
    answer: "\"\"",
    defence: [
      "The token sits in an httpOnly cookie, so scripts can’t read it",
      "It only travels over HTTPS",
      "It is signed, so changing one character makes it invalid",
    ],
  },
  {
    name: "An unknown website",
    icon: "plug",
    request: "POST /api/sale/create\nOrigin: https://not-ebillx.com",
    answer: "Origin https://not-ebillx.com not allowed by CORS",
    defence: [
      "Only listed websites may call the API from a browser",
      "Others are refused before any route runs",
      "The list lives in the environment, not in the code",
    ],
  },
  {
    name: "Another shop’s bill",
    icon: "home",
    request: "GET /api/sale/:saleId\n// a real id, from a different shop",
    answer: "Sale not found",
    defence: [
      "The shop id comes from the signed login, never from the request",
      "The bill must match both its own id and the shop’s",
      "The reply doesn’t even admit that the bill exists",
    ],
  },
  {
    name: "A made-up bill",
    icon: "code",
    request: "POST /api/sale/create\n{ items: [{ quantity: -5 }], totalAmount: 1 }",
    answer: "Quantity must be greater than zero",
    defence: [
      "The total is worked out on the server, so a sent one is ignored",
      "Quantities, charges and payments are checked one by one",
      "Stock is checked inside the same transaction that lowers it",
    ],
  },
  {
    name: "Too many requests",
    icon: "wave",
    request: "GET /api/products/search\n// request 251 in one minute",
    answer: "Too many requests, please try again later.",
    defence: [
      "250 requests a minute for each address",
      "The limit runs first, before sign-in or the database",
      "JSON bodies over 100 KB are refused",
    ],
  },
  {
    name: "The wrong file",
    icon: "box",
    request: "POST /api/products/import\nfile: invoice.exe",
    answer: "Only Excel files (.xlsx, .xls) are allowed",
    defence: [
      "Excel only, up to 5 MB",
      "The file stays in memory and is never written to the disk",
      "Rows are validated before the first one is saved",
    ],
  },
];

export const databaseGuards = [
  {
    title: "One way in",
    icon: "key",
    text: "The browser never talks to the database. Only the API does, and its connection string stays out of the code.",
  },
  {
    title: "Every shop in its own lane",
    icon: "flow",
    text: "All shops share one database, so every business record carries a shop id and every lookup checks it.",
  },
  {
    title: "No half-saved money",
    icon: "database",
    text: "Seven write paths run in transactions. If any step fails, MongoDB puts everything back.",
  },
  {
    title: "Rules the code can’t skip",
    icon: "check",
    text: "Unique indexes stop two bills sharing a number, or one person being marked twice on the same day.",
  },
  {
    title: "Secrets stay secret",
    icon: "shield",
    text: "Passwords are hashed with bcrypt, and the hash is left out of every reply.",
  },
  {
    title: "Deleting is careful",
    icon: "minus",
    text: "Products and suppliers are hidden, not erased, so an old bill still opens. A category in use can’t be removed.",
  },
];

// Missing features only. Never list an exact weakness here: the demo is live.
export const notBuiltYet = [
  { title: "Two-step sign-in", text: "Today it is an email and a strong password." },
  { title: "Sign out everywhere", text: "A login lasts five days. It can’t be ended early on another device." },
  { title: "Staff logins and roles", text: "One shop has one login. A cashier should see less than the owner." },
  { title: "A record of who did what", text: "Stock movements are logged. Sign-ins and edits are not." },
  { title: "Automated tests", text: "The money rules should be tested on every push, along with package updates." },
];
