export const roundToPaise = (amount) => Math.round(amount * 100) / 100;

export const inIndianDigits = (number) => number.toLocaleString("en-IN");

export const rupees = (amount) =>
  `₹${amount.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
