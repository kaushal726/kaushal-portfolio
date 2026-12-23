import { skillRows } from "../../content/profile";
import Icon from "../../components/ui/Icon";

const TINTS = [
  ["#CDEDEE", "#0A3F47"],
  ["#D8E8FF", "#0E3C7D"],
  ["#D6F2DF", "#0F5130"],
  ["#FFEDB3", "#664600"],
  ["#FFD6E1", "#861B40"],
  ["#E8E8EC", "#34343C"],
];
const ROW_SHIFT = [0, 3, 1]; // so the same colour never lines up between rows

const SkillList = ({ skills, shift, copy }) => (
  <ul className="skills__list" aria-hidden={copy}>
    {skills.map(({ name, icon }, index) => {
      const [background, color] = TINTS[(index + shift) % TINTS.length];
      return (
        <li key={name} style={{ background, color }}>
          <Icon name={icon} size={26} />
          {name}
        </li>
      );
    })}
  </ul>
);

const SkillRows = () =>
  skillRows.map((skills, index) => (
    <div key={index} className={`skills ${index % 2 ? "skills--reverse" : ""}`}>
      <SkillList skills={skills} shift={ROW_SHIFT[index]} />
      <SkillList skills={skills} shift={ROW_SHIFT[index]} copy />
    </div>
  ));

export default SkillRows;
