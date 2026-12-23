import type { Context } from "hono";
import type { ContentfulStatusCode } from "hono/utils/http-status";
import { MAX_BODY_BYTES } from "../constants.ts";
import type { AppEnv } from "../env.ts";

/** The only errors the API ever sends. They never name a note, a person or a field. */
export type ErrorCode = "unauthorized" | "invalid" | "not_found" | "changed" | "too_many" | "server";

const STATUS: Record<ErrorCode, ContentfulStatusCode> = {
  unauthorized: 401,
  invalid: 400,
  not_found: 404,
  changed: 409,
  too_many: 429,
  server: 500,
};

export class ApiError extends Error {
  readonly code: ErrorCode;
  readonly status: ContentfulStatusCode;
  constructor(code: ErrorCode) {
    super(code);
    this.code = code;
    this.status = STATUS[code];
  }
}

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Reads the request body as a JSON object. Anything else, or anything too big, is `invalid`. */
export async function readJson(c: Context<AppEnv>): Promise<Record<string, unknown>> {
  if (Number(c.req.header("content-length") ?? 0) > MAX_BODY_BYTES) throw new ApiError("invalid");
  const text = await c.req.text();
  if (text.length > MAX_BODY_BYTES) throw new ApiError("invalid");
  try {
    const body: unknown = JSON.parse(text);
    if (isRecord(body)) return body;
  } catch {
    // Falls through to the same answer as any other unusable body.
  }
  throw new ApiError("invalid");
}

export const splitList = (list: string | undefined): string[] =>
  (list ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
