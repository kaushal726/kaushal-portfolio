import analyticsPhonePoster from "../assets/clips/analytics-phone.webp";
import analyticsPhone from "../assets/clips/analytics-phone.mp4";
import analyticsPoster from "../assets/clips/analytics.webp";
import analytics from "../assets/clips/analytics.mp4";
import bookingPoster from "../assets/clips/booking.webp";
import booking from "../assets/clips/booking.mp4";
import eventPoster from "../assets/clips/event.webp";
import event from "../assets/clips/event.mp4";
import mapPoster from "../assets/clips/map.webp";
import map from "../assets/clips/map.mp4";
import posPhonePoster from "../assets/clips/pos-phone.webp";
import posPhone from "../assets/clips/pos-phone.mp4";
import posPoster from "../assets/clips/pos.webp";
import pos from "../assets/clips/pos.mp4";
import visionPoster from "../assets/clips/vision.webp";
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
  // Everything that happens at a table is one film.
  pos: staffApp({
    label:
      "One table’s evening in the POS: the order, the kitchen printer, a move to another table, a split bill and the day’s report",
    titles: ["Take the order", "Tell the kitchen", "Change the table", "Split the bill", "Close the day"],
    laptop: { src: pos, poster: posPoster, starts: [0, 14, 20.6, 40, 61.8] },
    phone: { src: posPhone, poster: posPhonePoster, starts: [0, 16.5, 22.7, 43.7, 64.4] },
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
