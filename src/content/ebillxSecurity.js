// How e-BillX holds up under attack, read from its backend source. `answer` is the message the API really sends.
export const attacks = [
  {
    name: "Password guessing",
    icon: "key",
    request: "POST /api/auth/login\n{ password: \"eleventh guess\" }",
    answer: "Too many tries. Please wait 15 minutes.",
    defence: [
      "Ten wrong tries in 15 minutes for each email and address",
      "Passwords are stored as bcrypt hashes, never as text",
      "A wrong email and a wrong password get the same reply",
    ],
  },
  {
    name: "Code guessing",
    icon: "lookup",
    request: "POST /api/auth/forgot-password/reset\n{ otp: \"123456\" }",
    answer: "This code is wrong or has expired. Check it, or ask for a new one.",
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
      "It is signed, so changing one character makes it invalid",
      "A new password signs out every device at once",
    ],
  },
  {
    name: "An unknown website",
    icon: "plug",
    request: "POST /api/sale/create\nOrigin: https://not-ebillx.com",
    answer: "Origin not allowed",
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
    request: "GET /api/products/search\n// request 301 in one minute",
    answer: "Too many tries. Please wait 40 seconds.",
    defence: [
      "300 requests a minute for each login, because many shops can share one address",
      "The limit runs before sign-in or the database",
      "JSON bodies over 100 KB are refused",
    ],
  },
  {
    name: "The wrong file",
    icon: "box",
    request: "POST /api/products/import\nfile: invoice.exe",
    answer: "Only Excel files (.xlsx, .xls) are allowed",
    defence: [
      "Excel only, up to 2 MB and 2,000 rows",
      "It is read in its own thread, with a time and a memory limit",
      "Rows are validated before the first one is saved",
    ],
  },
];

export const databaseGuards = [
  {
    title: "No bill saved twice",
    icon: "loop",
    text: "If the internet drops after a bill is saved, the screen sends the same request again and gets the first bill back.",
  },
  {
    title: "Every shop in its own lane",
    icon: "flow",
    text: "All shops share one database, so every business record carries a shop id and every lookup checks it.",
  },
  {
    title: "No half-saved money",
    icon: "database",
    text: "Every write that touches money or stock runs in a transaction. If any step fails, MongoDB puts everything back.",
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
  { title: "A list of devices", text: "A new password signs out every device. Signing out just one of them isn’t there yet." },
  { title: "Staff logins and roles", text: "One shop has one login. A cashier should see less than the owner." },
  { title: "A record of who did what", text: "Stock movements are logged. Sign-ins and edits are not." },
  { title: "Tests on every push", text: "138 tests check the bills, the dues and the limits. I start them by hand today." },
];
