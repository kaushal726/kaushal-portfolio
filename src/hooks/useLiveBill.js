import { useEffect, useState } from "react";
import { firstShop, goods, startingBills } from "../content/liveBill";
import { afterBill, factsOf, totalsOf } from "../lib/liveBill";
import { prefersReducedMotion } from "../lib/media";
import { useHold } from "./useHold";

const FILL_PACE = 260; // ms between two items that add themselves to a new bill
const WRITES = factsOf(firstShop).length;
const LAST_STEP = WRITES + 1; // the commit
const EMPTY = goods.map(() => 0);

/**
 * A bill to fill and save. Holding the button writes the five facts one by one; only the last step keeps them.
 * `torn` is the bill saved last, while it falls off the pad.
 */
export function useLiveBill() {
  const [shop, setShop] = useState(firstShop);
  const [quantities, setQuantities] = useState(EMPTY);
  const [filling, setFilling] = useState(true); // until the visitor changes something
  const [torn, setTorn] = useState(null);
  const [justSaved, setJustSaved] = useState(false);
  const { step, done, letGo, reset, holdHandlers } = useHold(LAST_STEP);
  const { gst, total } = totalsOf(quantities);

  useEffect(() => {
    if (!filling || step > 0) return undefined;
    const start = startingBills[shop.bills % startingBills.length];
    const next = quantities.findIndex((quantity, index) => quantity < Math.min(start[index], shop.stock[index]));
    if (next < 0) {
      setFilling(false);
      return undefined;
    }
    const timer = setTimeout(
      () => setQuantities((now) => now.map((quantity, index) => quantity + (index === next ? 1 : 0))),
      FILL_PACE,
    );
    return () => clearTimeout(timer);
  }, [filling, step, quantities, shop]);

  useEffect(() => {
    if (!done) return;
    if (!prefersReducedMotion()) setTorn({ number: shop.nextBill, quantities });
    setShop(afterBill(shop, quantities));
    setQuantities(EMPTY);
    setFilling(true);
    setJustSaved(true);
    reset();
  }, [done, shop, quantities, reset]);

  useEffect(() => {
    if (step > 0 && !done) setJustSaved(false);
  }, [step, done]);

  const change = (index, by) => {
    setFilling(false);
    setJustSaved(false);
    setQuantities((now) =>
      now.map((quantity, at) => (at === index ? Math.min(shop.stock[at], Math.max(0, quantity + by)) : quantity)),
    );
  };

  const before = factsOf(shop);
  const after = factsOf(afterBill(shop, quantities));
  const facts = before.map((fact, index) =>
    index < step ? { ...after[index], isNew: true } : { ...fact, isNew: justSaved },
  );

  return {
    number: shop.nextBill,
    stock: shop.stock,
    quantities,
    gst,
    total,
    change,
    facts,
    step,
    progress: step / LAST_STEP,
    letGo,
    justSaved,
    torn,
    dropTorn: () => setTorn(null),
    holdHandlers: total > 0 ? holdHandlers : {},
  };
}
