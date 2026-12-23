const NEAR_MISS_MIN = 4;

const words = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, "")
    .split(" ")
    .filter(Boolean);

/** True when the two words are one typo apart: a letter added, missing, wrong or swapped. */
const isOneTypoAway = (typed, word) => {
  if (typed.length < NEAR_MISS_MIN || Math.abs(typed.length - word.length) > 1) return false;
  let i = 0;
  while (i < typed.length && typed[i] === word[i]) i += 1;
  const rest = (text, from) => text.slice(from);
  return (
    rest(typed, i + 1) === rest(word, i + 1) ||
    rest(typed, i + 1) === rest(word, i) ||
    rest(typed, i) === rest(word, i + 1) ||
    (typed[i] === word[i + 1] && typed[i + 1] === word[i] && rest(typed, i + 2) === rest(word, i + 2))
  );
};

// The word may still be half typed, so its beginning counts too.
const isNearMiss = (typed, word) =>
  isOneTypoAway(typed, word) || isOneTypoAway(typed, word.slice(0, typed.length));

const scoreWord = (typed, title, all) => {
  if (title.startsWith(typed)) return 5;
  if (title.includes(typed)) return 4;
  if (all.some((word) => word.startsWith(typed))) return 3;
  if (typed.length > 2 && all.some((word) => word.includes(typed))) return 2;
  if (all.some((word) => isNearMiss(typed, word))) return 1;
  return 0;
};

/** Entries matching every typed word, best first. An empty query matches everything. */
export const search = (entries, query) => {
  const typed = words(query);
  return entries
    .map((entry) => {
      const title = words(entry.title).join(" ");
      const all = words([entry.title, entry.text, entry.words ?? "", entry.kind].join(" "));
      const scores = typed.map((word) => scoreWord(word, title, all));
      return { entry, matches: !scores.includes(0), score: scores.reduce((sum, score) => sum + score, 0) };
    })
    .filter(({ matches }) => matches)
    .sort((a, b) => b.score - a.score)
    .map(({ entry }) => entry);
};
