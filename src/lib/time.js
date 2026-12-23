const INDIA = "Asia/Kolkata";
const INDIA_OFFSET = -330; // minutes, the way Date.getTimezoneOffset reports it

export const twoDigits = (number) => String(number).padStart(2, "0");

export const timeInIndia = (date) =>
  date.toLocaleTimeString("en-IN", { timeZone: INDIA, hour: "numeric", minute: "2-digit" });

export const isIndianTime = (date) => date.getTimezoneOffset() === INDIA_OFFSET;

export const longDay = (date) =>
  date.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });

const greetings = [
  [5, "Up late? Save your work first."],
  [12, "Good morning. Make today count."],
  [17, "Good afternoon. Keep the momentum going."],
  [21, "Good evening. A great day is about to end."],
  [24, "Good night. Tomorrow’s bugs can wait."],
];

export const greeting = (date) => greetings.find(([until]) => date.getHours() < until)[1];

/** Whole years, months and days between a start date and `date`. */
export const elapsedSince = ({ year, month, day }, date) => {
  let months = (date.getFullYear() - year) * 12 + date.getMonth() - month;
  let days = date.getDate() - day;
  if (days < 0) {
    months -= 1;
    days += new Date(date.getFullYear(), date.getMonth(), 0).getDate(); // length of the previous month
  }
  return { years: Math.floor(months / 12), months: months % 12, days };
};

export const plural = (count, word) => (count === 1 ? word : `${word}s`);

export const dayNumber = (date) => Math.floor(date.getTime() / 86400000);

/** "24 Dec", with the year only when it isn't this one. */
export const shortDate = (time, now = new Date()) => {
  const date = new Date(time);
  const year = date.getFullYear() === now.getFullYear() ? undefined : "numeric";
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year });
};
