import { createLocalJWKSet, exportJWK, generateKeyPair, SignJWT, type JWTPayload } from "jose";
import { describe, expect, it } from "vitest";
import { verifyGoogleIdToken } from "../src/auth/google.ts";
import { issueSession } from "../src/auth/session.ts";
import { DAY_MS, SESSION_DAYS } from "../src/constants.ts";
import { makeWorld, OWNER, SITE } from "./helpers/world.ts";

const OWNER_ID = `dev:${OWNER}`;

const ownerCalls = (id: string) => [
  { path: "/notes/waiting", method: "GET" },
  { path: `/notes/${id}/pin`, method: "POST" },
  { path: `/notes/${id}`, method: "DELETE" },
  { path: "/posts/waiting", method: "GET" },
  { path: "/posts/any/publish", method: "POST" },
  { path: "/posts/any/decline", method: "POST" },
];

describe("owner only", () => {
  it("refuses a missing, broken, expired, foreign or stranger's token", async () => {
    const world = makeWorld();
    const note = await world.leave();
    const ownerToken = await world.signIn();
    const foreign = await new SignJWT({})
      .setProtectedHeader({ alg: "HS256" })
      .setSubject(OWNER_ID)
      .setExpirationTime("1h")
      .sign(new TextEncoder().encode("another-secret-another-secret-123456"));
    const unsigned = `${btoa(JSON.stringify({ alg: "none" }))}.${btoa(JSON.stringify({ sub: OWNER_ID }))}.`;
    const tokens = [
      undefined,
      "garbage",
      `${ownerToken}x`,
      await issueSession(world.env, OWNER_ID, Date.now() - (SESSION_DAYS + 1) * DAY_MS),
      await issueSession(world.env, "dev:nobody@example.com"),
      await world.signIn("stranger@example.com"),
      foreign,
      unsigned,
    ];
    for (const { path, method } of ownerCalls(note.id)) {
      for (const token of tokens) expect((await world.call(path, { method, token })).status).toBe(401);
    }
    expect(world.db.raw.prepare("SELECT status FROM notes").all()).toEqual([{ status: "waiting" }]);
  });

  it("keeps a sign-in for six months, and not longer", async () => {
    const world = makeWorld();
    await world.signIn(OWNER);
    const askAfter = async (days: number) =>
      (await world.call("/notes/waiting", { token: await issueSession(world.env, OWNER_ID, Date.now() - days * DAY_MS) })).status;
    expect(await askAfter(182)).toBe(200);
    expect(await askAfter(184)).toBe(401);
  });

  it("locks an account out as soon as it leaves the list", async () => {
    const world = makeWorld();
    const token = await world.signIn("second@example.com");
    expect((await world.call("/notes/waiting", { token })).status).toBe(200);
    world.env.OWNER_EMAILS = OWNER;
    expect((await world.call("/notes/waiting", { token })).status).toBe(401);
    world.env.OWNER_EMAILS = "";
    expect((await world.call("/notes/waiting", { token: await world.signIn("") })).status).toBe(401);
  });

  it("removes a note for good, and says so when there is none", async () => {
    const world = makeWorld();
    const note = await world.leave();
    const token = await world.signIn();
    expect((await world.call(`/notes/${note.id}`, { method: "DELETE", token })).status).toBe(200);
    expect((await world.call(`/notes/${note.id}`, { method: "DELETE", token })).status).toBe(404);
    expect((await world.call(`/notes/${note.id}/pin`, { method: "POST", token })).status).toBe(404);
    expect((await world.call(`/notes/${note.id}/status`)).status).toBe(404);
  });

  it("fails as a server problem, not as a sign-in, when the secret is too short", async () => {
    const world = makeWorld();
    const token = await world.signIn();
    world.env.SESSION_SECRET = "short";
    const response = await world.call("/notes/waiting", { token });
    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({ error: "server" });
  });
});

describe("signing in", () => {
  it("lets anyone in with Google, and marks only the owner as the owner", async () => {
    const world = makeWorld({ verifyGoogle: async (email) => ({ id: email, email, name: " Asha\u202E  M ", picture: null }) });
    const signIn = (idToken: unknown) => world.call("/auth/google", { method: "POST", body: { idToken } });
    expect(await (await signIn(OWNER)).json()).toMatchObject({ user: { name: "Asha M", picture: null, isOwner: true } });
    const answer = await (await signIn("stranger@example.com")).text();
    expect(JSON.parse(answer)).toMatchObject({ user: { isOwner: false } });
    expect(answer).not.toContain("stranger@example.com");
    expect((await signIn(undefined)).status).toBe(400);
  });

  it("has no local sign-in outside development", async () => {
    const response = await makeWorld({ devAuth: false }).call("/auth/dev", { method: "POST", body: { email: OWNER, name: "Owner" } });
    expect(response.status).toBe(404);
  });

  it("accepts only a genuine, current, verified Google token made for this site", async () => {
    const google = await generateKeyPair("RS256");
    const impostor = await generateKeyPair("RS256");
    const keys = createLocalJWKSet({ keys: [{ ...(await exportJWK(google.publicKey)), alg: "RS256" }] });
    const make = (claims: JWTPayload = {}, key = google.privateKey, expires = "1h") =>
      new SignJWT({ sub: "42", iss: "https://accounts.google.com", aud: "client", email: "Owner@Example.com", email_verified: true, ...claims })
        .setProtectedHeader({ alg: "RS256" })
        .setExpirationTime(expires)
        .sign(key);

    const picture = "https://lh3.googleusercontent.com/a/photo";
    const person = { id: "42", email: OWNER, name: "", picture: null };
    expect(await verifyGoogleIdToken(await make(), "client", keys)).toEqual(person);
    expect(await verifyGoogleIdToken(await make({ picture }), "client", keys)).toEqual({ ...person, picture });
    expect(await verifyGoogleIdToken(await make({ picture: "https://evil.example/a" }), "client", keys)).toEqual(person);
    const refused = [
      await make({ aud: "another-site" }),
      await make({ iss: "https://evil.example" }),
      await make({ email_verified: false }),
      await make({ email: undefined }),
      await make({}, impostor.privateKey),
      await make({}, google.privateKey, "-1h"),
      "garbage",
    ];
    for (const token of refused) {
      await expect(verifyGoogleIdToken(token, "client", keys)).rejects.toMatchObject({ code: "unauthorized" });
    }
    await expect(verifyGoogleIdToken(await make(), "", keys)).rejects.toThrow("GOOGLE_CLIENT_ID");
  });
});

describe("other websites", () => {
  it("may not read answers; the site itself may", async () => {
    const world = makeWorld();
    const allowed = await world.call("/notes", { origin: SITE });
    const refused = await world.call("/notes", { origin: "https://evil.example" });
    expect(allowed.headers.get("access-control-allow-origin")).toBe(SITE);
    expect(refused.headers.get("access-control-allow-origin")).toBeNull();
  });
});
