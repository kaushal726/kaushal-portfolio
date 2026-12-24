import { goods, GST_RATE } from "../content/liveBill";
import { roundToPaise } from "./money";

const sum = (numbers) => numbers.reduce((total, number) => total + number, 0);

export const totalsOf = (quantities) => {
  const price = sum(quantities.map((quantity, index) => quantity * goods[index].price));
  const gst = roundToPaise(price * GST_RATE);
  return { gst, total: roundToPaise(price + gst) };
};

/** The shop after a bill is saved. */
export const afterBill = (shop, quantities) => ({
  stock: shop.stock.map((count, index) => count - quantities[index]),
  nextBill: shop.nextBill + 1,
  bills: shop.bills + 1,
  stockEntries: shop.stockEntries + quantities.filter(Boolean).length,
  owed: roundToPaise(shop.owed + totalsOf(quantities).total),
});

/** The five things one save writes, in the order it writes them. */
export const factsOf = (shop) => [
  { name: "Next bill number", value: shop.nextBill },
  { name: "Bills", value: shop.bills },
  { name: "Items in stock", value: sum(shop.stock) },
  { name: "Stock history", value: shop.stockEntries },
  { name: "Customer owes", value: shop.owed, isMoney: true },
];
