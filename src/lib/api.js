import { getSession, signOut } from "./session";

const API_URL = process.env.REACT_APP_API_URL;

/** `code` is one of the API's error codes, or "offline" when no usable answer came back. */
export class ApiError extends Error {
  constructor(code) {
    super(code);
    this.code = code;
  }
}

export const callApi = async (path, { method = "GET", body } = {}) => {
  const token = getSession()?.token;
  let response;
  let answer;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers: {
        ...(body && { "Content-Type": "application/json" }),
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: body && JSON.stringify(body),
    });
    answer = await response.json();
  } catch {
    throw new ApiError("offline");
  }
  if (response.status === 401) signOut(); // the session ran out, so the page offers to sign in again
  if (!response.ok) throw new ApiError(answer.error);
  return answer;
};

/** The query for one page of a list. Pass the previous answer's `next` as `before`. */
export const pageQuery = ({ limit, before, ...rest }) =>
  new URLSearchParams({ limit, ...(before && { before }), ...rest });
