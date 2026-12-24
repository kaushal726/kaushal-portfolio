import {
  BillArt,
  GrowthArt,
  OneBoxArt,
  ShieldArt,
  ShopsArt,
  TogetherArt,
} from "../components/illustrations/ebillxCards";
import { routes } from "./site";

// The shop rules inside e-BillX, read from its controllers. The amounts are worked examples.
export const shopDay = [
  {
    title: "A bill is made",
    short: "New bill",
    icon: "check",
    text: "The server works out discount, GST and total for every line. It never accepts a total from the browser.",
    example: [
      ["Price", "₹1,000"],
      ["Discount, 10%", "− ₹100"],
      ["GST, 18% of ₹900", "+ ₹162"],
    ],
    result: ["Total", "₹1,062"],
  },
  {
    title: "Stock comes in",
    short: "Stock in",
    icon: "box",
    text: "New stock rarely costs the same as the old. The cost price becomes the weighted average of both.",
    example: [
      ["On the shelf", "20 at ₹100"],
      ["Delivered", "30 at ₹110"],
    ],
    result: ["New cost price", "₹106"],
  },
  {
    title: "A walk-in clears old dues",
    short: "Old dues",
    icon: "person",
    text: "The oldest bill is settled first and the rest moves to the next one. Paying more than the due is refused.",
    example: [
      ["Pays", "₹700"],
      ["June bill, ₹500 due", "Paid"],
    ],
    result: ["July bill, ₹400 due", "₹200 left"],
  },
  {
    title: "A bill was wrong",
    short: "Fix a bill",
    icon: "loop",
    text: "An edit first takes back the old stock, history and balance, then applies the new ones. All in one transaction.",
    example: [
      ["In stock", "10"],
      ["Take back the old bill", "+ 5"],
      ["Apply the new bill", "− 3"],
    ],
    result: ["In stock", "12"],
  },
  {
    title: "Salaries are due",
    short: "Salaries",
    icon: "briefcase",
    text: "Attendance becomes pay. Half days count as half, and each person has their own rule for Sundays.",
    example: [
      ["Weekly salary", "₹7,000"],
      ["5 days and 1 half day", "5.5"],
      ["Paid Sunday", "+ 1"],
    ],
    result: ["To pay", "₹6,500"],
  },
  {
    title: "The year turns",
    short: "New year",
    icon: "arrowRight",
    text: "Bill numbers restart every April. Each shop has its own counter, and it moves inside the bill’s transaction.",
    example: [["31 March", "26‑27/412"]],
    result: ["1 April", "27‑28/001"],
  },
];

// Shown on the Work page; each one opens the part of the e-BillX page that explains it.
export const ebillxHighlights = [
  {
    title: "The shop’s maths, done",
    text: "GST after discount, average cost, dues, part payments and salaries.",
    Art: BillArt,
    to: `${routes.ebillx}#shop`,
  },
  {
    title: "No half-saved bills",
    text: "Stock, history, dues and the bill number all change together, or not at all.",
    Art: TogetherArt,
    to: `${routes.ebillx}#transaction`,
  },
  {
    title: "Every shop stays separate",
    text: "Many shops share one database, and every lookup checks whose record it is.",
    Art: ShopsArt,
    to: `${routes.ebillx}#database`,
  },
  {
    title: "Safe by design",
    text: "How it handles guessed passwords, fake bills and bad files, and what I’m adding next.",
    Art: ShieldArt,
    to: `${routes.ebillx}#security`,
  },
  {
    title: "Kept simple",
    text: "Why everything a bill needs lives together, and which parts I would move out first.",
    Art: OneBoxArt,
    to: `${routes.ebillx}#monolith`,
  },
  {
    title: "Room to grow",
    text: "The plan for more shops, longer history and busier evenings, step by step.",
    Art: GrowthArt,
    to: `${routes.ebillx}#scaling`,
  },
];
