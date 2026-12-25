// One picture for each idea, used wherever that idea is shown. All are 3:2, with words in them, so never crop them much.
// Each has two files, both 3:2: photos/ is LARGE pixels wide, photos/small/ is SMALL. Show them with <Photo>.
export const LARGE = 1400;
export const SMALL = 800;

const files = require.context("../assets/photos", true, /\.webp$/);
const pair = (name) => ({ small: files(`./small/${name}.webp`), large: files(`./${name}.webp`) });

export const photos = {
  bill: pair("bill"),
  edge: pair("edge"),
  frontends: pair("frontends"),
  gate: pair("gate"),
  growth: pair("growth"),
  index: pair("index"),
  layers: pair("layers"),
  local: pair("local"),
  monolith: pair("monolith"),
  monorepo: pair("monorepo"),
  offline: pair("offline"),
  pipeline: pair("pipeline"),
  security: pair("security"),
  services: pair("services"),
  shops: pair("shops"),
  simple: pair("simple"),
  split: pair("split"),
  sync: pair("sync"),
  tenants: pair("tenants"),
  transaction: pair("transaction"),
  vision: pair("vision"),
};
