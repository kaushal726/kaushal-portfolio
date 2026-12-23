import Icon from "../../components/ui/Icon";

const CardHeader = ({ icon, title, note, status, ink, tint }) => (
  <div className="me-head">
    <span className="me-head__icon" style={{ background: tint, color: ink }}>
      <Icon name={icon} />
    </span>
    <div>
      <b>{title}</b>
      <span>{note}</span>
    </div>
    <span className="me-head__status" style={{ background: tint, color: ink }}>
      {status}
    </span>
  </div>
);

/** The white card that goes with one step of "A little about me". */
const AboutMeCard = ({ step }) => (
  <div className="me__card">
    <CardHeader {...step.card} />
    {step.body}
  </div>
);

export default AboutMeCard;
