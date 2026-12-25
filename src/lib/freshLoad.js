// True only while the page that the browser itself opened is being drawn. Pages reached from the menu come later.
let fresh = true;

export const isFreshLoad = () => fresh;

export const endFreshLoad = () => {
  fresh = false;
};
