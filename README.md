# Kaushal Raj

My portfolio, live at **[kaushalraj.online](https://kaushalraj.online)**.

I'm a full-stack and DevOps developer and an AI engineering enthusiast. This site shows how I work, and visitors can write on it too: publish an article, or draw a note for the wall.

[![The home page: a white signature on a moving peacock background](docs/home.jpg)](https://kaushalraj.online)

<p align="center">
  <img src="docs/phone-work.jpg" width="30%" alt="The Work page on a phone">
  <img src="docs/phone-community.jpg" width="30%" alt="The Community page on a phone">
  <img src="docs/phone-guestbook.jpg" width="30%" alt="The Guestbook page on a phone">
</p>

## What's inside

| Page | What it does |
| --- | --- |
| [Home](https://kaushalraj.online) | My signature on a WebGL background, my skills, the time I've been working, and a quote for the day |
| [About](https://kaushalraj.online/about) | Where I've worked and the tools I use |
| [Projects](https://kaushalraj.online/work) | e-BillX, my billing app, and the architectures I've worked with |
| [Community](https://kaushalraj.online/community) | Sign in with Google to publish articles and short posts, and to like others' |
| [Guestbook](https://kaushalraj.online/guestbook) | Draw or write a note, no account needed |
| [Contact](https://kaushalraj.online/contact) | A letter that lands in my inbox |
| [Search](https://kaushalraj.online/search) | Finds pages, skills and architectures |

Nothing a visitor writes is public until I've read it. Phones get their own layouts, not the desktop page squeezed into one column.

## How it fits together

```mermaid
flowchart LR
  B[Browser] -->|pages| N[Netlify<br>React site]
  B -->|notes and posts| W[Cloudflare Worker<br>Hono API]
  W --> D[(D1<br>SQLite)]
  B -->|sign-in| G[Google]
  B -->|contact form| E[EmailJS]
```

- **Site:** React 18 and React Router, with plain CSS. The home background is a small hand-written shader.
- **API:** TypeScript on a Cloudflare Worker, with a D1 database.
- **Sign-in:** Google confirms who you are. The Worker checks that and gives the browser its own session, good for six months.

## Run it on your computer

You need Node 22.19 or newer.

**1. Get the code**

```bash
git clone https://github.com/kaushal726/kaushal-portfolio.git
cd kaushal-portfolio
npm install
```

**2. Start the API** in one terminal. It uses a local database, so nothing touches the live one.

```bash
cd api
npm install
cp .dev.vars.example .dev.vars   # then set SESSION_SECRET to a long random string
npm run db:migrate:local
npm run dev                      # http://localhost:8799
```

**3. Start the site** in another terminal, from the main folder. The API only accepts port 3100.

```bash
PORT=3100 npm start              # http://localhost:3100
```

The site also opens without the API, but Community and Guestbook will have nothing to load. The contact form sends real email even from your computer.

## Where things are

```text
src/
  content/      facts, lists and links: start here to make it yours
  pages/        one folder per page
  components/   ui/ (small parts), layout/ (menu, footer), illustrations/
  hooks/, lib/  shared logic
  styles/       one CSS file per area
api/
  src/          the Worker: auth/, notes/, posts/
  migrations/   the database, one step per file
  tests/        run with npm test inside api/
```

Every API request and the steps to set up your own copy are in [api/README.md](api/README.md).

## Putting it live

- **Site:** Netlify builds every pull request as a preview, and publishes `main` on its own.
- **API:** goes live only when `npx wrangler deploy` is run inside `api/`.

## Using it for your own site

Start with `src/content/`, then the headings inside `src/pages/`. In `src/content/site.js`, replace the EmailJS keys, or your visitors' messages will come to me.

## Say hello

[kausraj11@gmail.com](mailto:kausraj11@gmail.com) · [LinkedIn](https://www.linkedin.com/in/kaushal-raj-074673213) · [GitHub](https://github.com/kaushal726)
