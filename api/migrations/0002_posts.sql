-- People who signed in with Google, and what they publish. Timestamps are epoch milliseconds.

CREATE TABLE users (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  name TEXT NOT NULL,
  picture TEXT,
  created_at INTEGER NOT NULL
);

-- An article has a title and a cover. A post is only its body. live_at is set the first time it goes live.
-- revision goes up with every edit, so the owner can only publish the text they actually read.
CREATE TABLE posts (
  id TEXT PRIMARY KEY,
  author_id TEXT NOT NULL REFERENCES users (id),
  kind TEXT NOT NULL CHECK (kind IN ('article', 'post')),
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  cover TEXT NOT NULL,
  words INTEGER NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('waiting', 'live', 'declined')),
  revision INTEGER NOT NULL DEFAULT 1,
  created_at INTEGER NOT NULL,
  live_at INTEGER
);

CREATE INDEX idx_posts_status_live ON posts (status, live_at DESC, id DESC);
CREATE INDEX idx_posts_author_created ON posts (author_id, created_at DESC);

CREATE TABLE likes (
  post_id TEXT NOT NULL REFERENCES posts (id) ON DELETE CASCADE,
  user_id TEXT NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  PRIMARY KEY (post_id, user_id)
) WITHOUT ROWID;
