-- Guestbook notes (Cloudflare D1 / SQLite). Timestamps are epoch milliseconds.
-- strokes is the drawing as JSON: one flat [x, y, x, y, ...] list per stroke.
-- sender is a keyed hash of the visitor's IP address, kept for a day to limit how many notes one person leaves.

CREATE TABLE notes (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  message TEXT NOT NULL,
  strokes TEXT NOT NULL,
  ink TEXT NOT NULL,
  paper TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('waiting', 'pinned')),
  sender TEXT,
  created_at INTEGER NOT NULL
);

CREATE INDEX idx_notes_status_created ON notes (status, created_at DESC, id DESC);
CREATE INDEX idx_notes_sender_created ON notes (sender, created_at);
