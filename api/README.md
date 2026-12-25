# Portfolio API

One Cloudflare Worker and one D1 database, on the free plan. It holds the Guestbook, where anyone can leave a note, and the Community, where people who sign in with Google publish articles and short posts. Nothing a visitor writes is public until the owner has read it.

## Run it locally

```bash
npm install
cp .dev.vars.example .dev.vars   # then put a random SESSION_SECRET in it
npm run db:migrate:local
npm run db:sample:local          # optional: a few made-up notes and posts
npm run dev                      # http://localhost:8799
```

`npm test` runs the tests against real SQLite. Nothing here touches Cloudflare unless a command says `remote` or `deploy`.

## Requests

| Request | Who | What it does |
| --- | --- | --- |
| `GET /notes?limit&before` | anyone | Pinned notes, newest first. Send `next` back as `before` for the next page. |
| `POST /notes` | anyone | Leaves a note for review. Five a day per address. |
| `GET /notes/:id/status` | anyone with the id | `waiting` or `pinned`. |
| `GET /notes/waiting` | owner | Notes to review. |
| `POST /notes/:id/pin` | owner | Puts a note on the wall. |
| `DELETE /notes/:id` | owner | Deletes a note for good. |
| `GET /posts?kind&limit&before` | anyone | Live posts, newest first. Articles come as an excerpt. |
| `GET /posts/:id` | anyone | One whole post. One that isn't live is only for its author and the owner. |
| `POST /posts` | signed in | Sends a post for review. Five a day. The owner's own go live at once. |
| `PUT /posts/:id` | its author | Rewrites it and sends it back for review. |
| `DELETE /posts/:id` | its author, owner | Deletes it for good. |
| `GET /posts/mine` | signed in | Everything they wrote, with its status. |
| `PUT`, `DELETE /posts/:id/like` | signed in | Likes a live post, or takes it back. |
| `GET /posts/waiting` | owner | Posts to review, oldest first. |
| `POST /posts/:id/publish`, `/decline` | owner | Decides. Needs the `revision` that was read. |
| `POST /auth/google` | anyone | Swaps a Google ID token for a session token, good for six months. |

Errors are always `{ "error": "unauthorized" | "invalid" | "not_found" | "changed" | "too_many" | "server" }`.

## Put it live

1. `npx wrangler login`
2. `npx wrangler d1 create kaushal-portfolio`, then put the printed id in `wrangler.toml`.
3. `npm run db:migrate:remote`
4. In Google Cloud Console, make an OAuth client ID (Web) with the site's address as an allowed origin. Put it in `GOOGLE_CLIENT_ID` in `wrangler.toml` and in the site's `.env.production`.
5. `npx wrangler secret put SESSION_SECRET` (32 or more random characters) and `npx wrangler secret put OWNER_EMAILS`.
6. `npx wrangler deploy`, then put the printed address in the site's `.env.production` as `REACT_APP_API_URL`.
