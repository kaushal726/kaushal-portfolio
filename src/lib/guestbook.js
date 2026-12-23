import { callApi, pageQuery } from "./api";

/** Resolves to { notes, next }. */
export const listNotes = (page) => callApi(`/notes?${pageQuery(page)}`);
export const leaveNote = (note) => callApi("/notes", { method: "POST", body: note }).then((answer) => answer.note);
export const noteStatus = (id) => callApi(`/notes/${id}/status`).then((answer) => answer.status);

// For the owner only
export const listWaitingNotes = (page) => callApi(`/notes/waiting?${pageQuery(page)}`);
export const pinNote = (id) => callApi(`/notes/${id}/pin`, { method: "POST" });
export const removeNote = (id) => callApi(`/notes/${id}`, { method: "DELETE" });
