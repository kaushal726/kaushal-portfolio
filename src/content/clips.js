import analyticsPhonePoster from "../assets/clips/analytics-phone.jpg";
import analyticsPhone from "../assets/clips/analytics-phone.mp4";
import analyticsPoster from "../assets/clips/analytics.jpg";
import analytics from "../assets/clips/analytics.mp4";
import bookingPoster from "../assets/clips/booking.jpg";
import booking from "../assets/clips/booking.mp4";
import eventPoster from "../assets/clips/event.jpg";
import event from "../assets/clips/event.mp4";
import kitchenPhonePoster from "../assets/clips/kitchen-phone.jpg";
import kitchenPhone from "../assets/clips/kitchen-phone.mp4";
import kitchenPoster from "../assets/clips/kitchen.jpg";
import kitchen from "../assets/clips/kitchen.mp4";
import mapPoster from "../assets/clips/map.jpg";
import map from "../assets/clips/map.mp4";
import movePhonePoster from "../assets/clips/move-phone.jpg";
import movePhone from "../assets/clips/move-phone.mp4";
import movePoster from "../assets/clips/move.jpg";
import move from "../assets/clips/move.mp4";
import posPhonePoster from "../assets/clips/pos-phone.jpg";
import posPhone from "../assets/clips/pos-phone.mp4";
import posPoster from "../assets/clips/pos.jpg";
import pos from "../assets/clips/pos.mp4";
import splitPhonePoster from "../assets/clips/split-phone.jpg";
import splitPhone from "../assets/clips/split-phone.mp4";
import splitPoster from "../assets/clips/split.jpg";
import split from "../assets/clips/split.mp4";
import visionPoster from "../assets/clips/vision.jpg";
import vision from "../assets/clips/vision.mp4";

const DESKTOP = { width: 1280, height: 800 };
const PHONE = { width: 540, height: 1168, isPhone: true };
const STAFF_LAPTOP = { width: 1920, height: 1200 };
const STAFF_PHONE = { width: 824, height: 1784, isPhone: true };

/** The app that staff use, filmed twice: narrow screens get `onPhone`. */
const staffApp = ({ label, titles, laptop, phone }) => {
  const film = (size, { src, poster, starts }) => ({
    ...size,
    src,
    poster,
    label,
    parts: titles.map((title, index) => ({ at: starts[index], title })),
  });
  return { ...film(STAFF_LAPTOP, laptop), onPhone: film(STAFF_PHONE, phone) };
};

// Films of the real products, by the `clip` name in content/career.js. Each is told in a few `parts`: where one starts (`at`,
// in seconds) and where the picture moves in (`focus`: x and y in percent, and how close).
// Only public pages or sample data: never a customer's.
export const clips = {
  event: {
    ...PHONE,
    src: event,
    poster: eventPoster,
    label: "Finding a New Year party on a phone and opening its page",
    parts: [
      { at: 0, title: "Pick a party" },
      { at: 3, title: "Open its page" },
      { at: 9.4, title: "Lock the price", focus: { x: 50, y: 16, zoom: 1.1 } },
    ],
  },
  booking: {
    ...PHONE,
    src: booking,
    poster: bookingPoster,
    label: "Booking a table on a phone: who is coming, what time, then a table on the venue’s floor plan",
    parts: [
      { at: 0, title: "Who is coming" },
      { at: 7, title: "What time", focus: { x: 50, y: 74, zoom: 1.1 } },
      { at: 10.5, title: "Which table", focus: { x: 40, y: 42, zoom: 1.3 } },
    ],
  },
  pos: staffApp({
    label: "Taking an order at a table, placing it, and finding it in the day’s report",
    titles: ["Take the order", "It joins the bill", "The report adds up"],
    laptop: { src: pos, poster: posPoster, starts: [0, 10.9, 14] },
    phone: { src: posPhone, poster: posPhonePoster, starts: [0, 13.3, 16.5] },
  }),
  move: staffApp({
    label: "Moving an order from table D1 to table T17",
    titles: ["Pick the order", "Pick the new table", "Say why"],
    laptop: { src: move, poster: movePoster, starts: [0, 1.9, 7.9] },
    phone: { src: movePhone, poster: movePhonePoster, starts: [0, 3.5, 9.6] },
  }),
  split: staffApp({
    label: "Splitting one bill between two people, item by item",
    titles: ["One bill", "Tick what each had", "Each gets a bill"],
    laptop: { src: split, poster: splitPoster, starts: [0, 2.1, 13.8] },
    phone: { src: splitPhone, poster: splitPhonePoster, starts: [0, 2.1, 14.9] },
  }),
  kitchen: staffApp({
    label: "The printers of a venue: one for the kitchen, one for the bar, one for the bills",
    titles: ["Food to the kitchen", "Drinks to the bar", "Bills at the counter"],
    laptop: { src: kitchen, poster: kitchenPoster, starts: [0, 3, 6.6] },
    phone: { src: kitchenPhone, poster: kitchenPhonePoster, starts: [0, 2.7, 6.2] },
  }),
  analytics: staffApp({
    label: "A venue’s sales for the week, what sold, and when it was busy",
    titles: ["The week’s sales", "What sold", "When it got busy"],
    laptop: { src: analytics, poster: analyticsPoster, starts: [0, 5.1, 10.5] },
    phone: { src: analyticsPhone, poster: analyticsPhonePoster, starts: [0, 5.1, 10.5] },
  }),
  map: {
    ...DESKTOP,
    src: map,
    poster: mapPoster,
    label: "Zooming into the MapmyIndia map and switching its layers",
    parts: [
      { at: 0, title: "Zoom in" },
      { at: 4, title: "Open the layers", focus: { x: 100, y: 20, zoom: 1.8 } },
      { at: 6, title: "See it from above" },
    ],
  },
  vision: {
    ...DESKTOP,
    src: vision,
    poster: visionPoster,
    label: "Buildings and vehicles marked by AI in street, satellite and 3D pictures",
    parts: [
      { at: 0, title: "Street photos", focus: { x: 75, y: 65, zoom: 1.35 } },
      { at: 4, title: "Satellite", focus: { x: 75, y: 65, zoom: 1.35 } },
      { at: 8.8, title: "3D from photos", focus: { x: 75, y: 65, zoom: 1.35 } },
    ],
  },
};
