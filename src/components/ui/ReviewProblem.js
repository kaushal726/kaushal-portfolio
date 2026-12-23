const ReviewProblem = ({ text, onRetry }) => (
  <section className="panel review-problem" role="alert" style={{ "--tint": "#FFD0DC" }}>
    <p className="subtitle">{text}</p>
    <button type="button" className="button" onClick={onRetry}>
      Load again
    </button>
  </section>
);

export default ReviewProblem;
