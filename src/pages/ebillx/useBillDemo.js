import { useEffect, useReducer } from "react";
import { prefersReducedMotion } from "../../lib/media";
import { roundToPaise } from "../../lib/money";

export const products = [
  { name: "Basmati rice, 5 kg", price: 480, gst: 5 },
  { name: "Sunflower oil, 1 L", price: 150, gst: 5 },
  { name: "Notebook, 200 pages", price: 60, gst: 12 },
];

export const billSteps = [
  "Check the stock",
  "Write the bill",
  "Lower the stock",
  "Log the movement",
  "Update the customer",
  "Commit",
];

export const CRASH_STEP = 3;
const COMMIT_STEP = billSteps.length - 1;
const STEP_TIME = 420;
const MOST_ITEMS = 40;

export const billTotals = (quantities) =>
  quantities.reduce(
    ({ gst, total }, quantity, index) => {
      const amount = quantity * products[index].price;
      const tax = roundToPaise((amount * products[index].gst) / 100);
      return { gst: roundToPaise(gst + tax), total: roundToPaise(total + amount + tax) };
    },
    { gst: 0, total: 0 }
  );

const initialState = {
  quantities: [2, 3, 1],
  willCrash: false,
  step: null, // the step running now, or null
  result: null, // "saved" | "crashed" | "short" | "empty"
  shortOf: null,
  // What the pretend database holds. Only the last step ever changes it.
  saved: { stock: [4, 12, 30], customerOwes: 1200, stockRecords: 48, nextBill: 8 },
};

const commit = (saved, quantities) => ({
  stock: saved.stock.map((count, index) => count - quantities[index]),
  customerOwes: roundToPaise(saved.customerOwes + billTotals(quantities).total),
  stockRecords: saved.stockRecords + quantities.filter(Boolean).length,
  nextBill: saved.nextBill + 1,
});

const runStep = (state) => {
  const { step, quantities, saved, willCrash } = state;
  if (step === 0) {
    const short = quantities.findIndex((quantity, index) => quantity > saved.stock[index]);
    if (short >= 0) return { ...state, step: null, result: "short", shortOf: products[short].name };
  }
  if (step === CRASH_STEP && willCrash) return { ...state, step: null, result: "crashed" };
  if (step === COMMIT_STEP) return { ...state, step: null, result: "saved", saved: commit(saved, quantities) };
  return { ...state, step: step + 1 };
};

const reducer = (state, action) => {
  const running = state.step !== null;
  if (action.type === "tick") return running ? runStep(state) : state;
  if (running) return state;
  switch (action.type) {
    case "change": {
      const quantities = [...state.quantities];
      quantities[action.index] = Math.min(MOST_ITEMS, Math.max(0, quantities[action.index] + action.by));
      return { ...state, quantities, result: null };
    }
    case "toggleCrash":
      return { ...state, willCrash: !state.willCrash, result: null };
    case "save":
      return state.quantities.some(Boolean)
        ? { ...state, step: 0, result: null }
        : { ...state, result: "empty" };
    default:
      return state;
  }
};

export function useBillDemo() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { step } = state;

  useEffect(() => {
    if (step === null) return undefined;
    const timer = setTimeout(() => dispatch({ type: "tick" }), prefersReducedMotion() ? 0 : STEP_TIME);
    return () => clearTimeout(timer);
  }, [step]);

  return [state, dispatch];
}
