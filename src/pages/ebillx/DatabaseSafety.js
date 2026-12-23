import Heading from "../../components/ui/Heading";
import PhoneList from "../../components/ui/PhoneList";
import { databaseGuards } from "../../content/ebillxSecurity";

const DatabaseSafety = () => (
  <section id="database-safety" className="panel" style={{ "--tint": "#F4F3F6" }}>
    <Heading>How the database stays safe</Heading>
    <PhoneList items={databaseGuards} limit={4}>
      <div className="rules">
        {databaseGuards.map(({ title, text }) => (
          <article key={title} className="card" data-reveal>
            <h3 className="subtitle">{title}</h3>
            <p className="card__text">{text}</p>
          </article>
        ))}
      </div>
    </PhoneList>
  </section>
);

export default DatabaseSafety;
