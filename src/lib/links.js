const ADDRESS = /https?:\/\/[^\s)\]>"'`]+/g;

/** Every web address in a text, once each. */
export const linksIn = (text) => [...new Set(text.match(ADDRESS))];
