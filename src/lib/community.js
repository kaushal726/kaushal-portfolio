import { callApi, pageQuery } from "./api";

const onePost = ({ post }) => post;
const allPosts = ({ posts }) => posts;

/** Resolves to { posts, next }. */
export const listPosts = (page) => callApi(`/posts?${pageQuery(page)}`);
export const listOwnPosts = () => callApi("/posts/mine").then(allPosts);
export const readPost = (id) => callApi(`/posts/${id}`).then(onePost);
export const publishPost = (draft) => callApi("/posts", { method: "POST", body: draft }).then(onePost);
export const editPost = (id, draft) => callApi(`/posts/${id}`, { method: "PUT", body: draft }).then(onePost);
export const removePost = (id) => callApi(`/posts/${id}`, { method: "DELETE" });
export const setLike = (id, liked) => callApi(`/posts/${id}/like`, { method: liked ? "PUT" : "DELETE" });

// For the owner only. `revision` says which text was read, so a later edit can't slip through.
const review = (action) => ({ id, revision }) =>
  callApi(`/posts/${id}/${action}`, { method: "POST", body: { revision } });
export const listWaitingPosts = () => callApi("/posts/waiting").then(allPosts);
export const approvePost = review("publish");
export const declinePost = review("decline");
