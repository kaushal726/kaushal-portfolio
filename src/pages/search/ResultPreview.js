import ButtonLink from "../../components/ui/ButtonLink";
import Icon from "../../components/ui/Icon";

const PREVIEW_ICON = 150;

/** What the chosen result is, before opening it. Larger screens only. */
const ResultPreview = ({ entry: { title, text, icon, to, Art, tint } }) => (
  <aside className="preview" style={{ background: tint }} aria-label="Preview">
    <div key={title} className="preview__art swap">
      {Art ? <Art /> : <Icon name={icon} size={PREVIEW_ICON} stroke={1.2} />}
    </div>
    <div className="preview__text">
      <div>
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
      <ButtonLink to={to} icon="arrowRight">
        Open
      </ButtonLink>
    </div>
  </aside>
);

export default ResultPreview;
