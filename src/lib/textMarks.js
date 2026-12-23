// Puts the marks that richText.js understands around, or in front of, the selected text of a textarea.
const LINK_ADDRESS = "https://";

/** Types text over a range the way a person would, so undo keeps working and React hears about it. */
const typeOver = (field, start, end, text) => {
  field.focus();
  field.setSelectionRange(start, end);
  if (document.execCommand("insertText", false, text)) return;
  field.setRangeText(text, start, end, "end");
  field.dispatchEvent(new Event("input", { bubbles: true }));
};

const around = (mark, placeholder) => (field) => {
  const { selectionStart: start, selectionEnd: end, value } = field;
  const text = value.slice(start, end) || placeholder;
  typeOver(field, start, end, `${mark}${text}${mark}`);
  field.setSelectionRange(start + mark.length, start + mark.length + text.length);
};

/** Marks every selected line, or takes the marks away when all of them already have it. */
const inFront = (mark) => (field) => {
  const { selectionStart, selectionEnd, value } = field;
  const start = value.lastIndexOf("\n", selectionStart - 1) + 1;
  const lineEnd = value.indexOf("\n", selectionEnd);
  const end = lineEnd < 0 ? value.length : lineEnd;
  const lines = value.slice(start, end).split("\n");
  const isMarked = lines.every((line) => line.startsWith(mark));
  const text = lines.map((line) => (isMarked ? line.slice(mark.length) : `${mark}${line}`)).join("\n");
  typeOver(field, start, end, text);
};

const link = (field) => {
  const { selectionStart: start, selectionEnd: end, value } = field;
  const label = value.slice(start, end) || "link text";
  typeOver(field, start, end, `[${label}](${LINK_ADDRESS})`);
  const address = start + label.length + "[](".length;
  field.setSelectionRange(address, address + LINK_ADDRESS.length);
};

export const textMarks = [
  { label: "Heading", icon: "heading", apply: inFront("## ") },
  { label: "Bold", icon: "bold", apply: around("**", "bold") },
  { label: "Quote", icon: "quote", apply: inFront("> ") },
  { label: "List", icon: "list", apply: inFront("- ") },
  { label: "Link", icon: "link", apply: link },
  { label: "Code", icon: "code", apply: around("`", "code"), wideOnly: true },
];
