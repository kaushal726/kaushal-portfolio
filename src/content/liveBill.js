// The bill visitors make at the top of Work. Sample goods and numbers; what a save changes is read from the sale controller.
export const GST_RATE = 0.05;

export const goods = [
  { name: "Basmati rice, 5\u00a0kg", price: 480 },
  { name: "Sunflower oil, 1\u00a0L", price: 160 },
  { name: "Tea, 500\u00a0g", price: 240 },
];

export const firstShop = { stock: [84, 142, 55], nextBill: 49, bills: 48, stockEntries: 126, owed: 1200 };

// How many of each good a new bill starts with, one bill after another.
export const startingBills = [
  [2, 1, 1],
  [1, 3, 0],
  [3, 0, 2],
];

export const sayings = {
  idle: "Keep it pressed till the end.",
  letGo: "You let go, so nothing was saved. Not even half a bill.",
  saved: "Saved. All five changed together.",
};
