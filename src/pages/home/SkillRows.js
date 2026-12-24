import { skillRows } from "../../content/profile";
import Icon from "../../components/ui/Icon";

const SkillList = ({ skills, copy }) => (
  <ul className="skills__list" aria-hidden={copy}>
    {skills.map(({ name, icon }) => (
      <li key={name}>
        <Icon name={icon} size={26} />
        {name}
      </li>
    ))}
  </ul>
);

const SkillRows = () =>
  skillRows.map((skills, index) => (
    <div key={index} className={`skills ${index % 2 ? "skills--reverse" : ""}`}>
      <SkillList skills={skills} />
      <SkillList skills={skills} copy />
    </div>
  ));

export default SkillRows;
