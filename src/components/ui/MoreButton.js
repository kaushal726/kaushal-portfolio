/** Loads the next part of a list. `status` is the list's own: "loading-more" and "more-failed" change the words. */
const MoreButton = ({ status, onClick, children }) => {
  const isLoading = status === "loading-more";
  return (
    <button type="button" className="button more-button" onClick={onClick} disabled={isLoading}>
      {isLoading ? "Loading…" : status === "more-failed" ? "That didn’t load. Try again" : children}
    </button>
  );
};

export default MoreButton;
