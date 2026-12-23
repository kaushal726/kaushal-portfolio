import { useState } from "react";
import { quotes } from "../content/quotes";
import { dayNumber } from "../lib/time";

/** The quote of the day, and a way to move on to another one. */
export function useQuote() {
  const [index, setIndex] = useState(() => dayNumber(new Date()) % quotes.length);
  return { quote: quotes[index], next: () => setIndex((index + 1) % quotes.length) };
}
