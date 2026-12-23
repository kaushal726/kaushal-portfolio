import { useState } from "react";
import { FiveServicesArt, OneServiceArt } from "../../components/illustrations/transactions";
import Heading from "../../components/ui/Heading";
import ToggleGroup from "../../components/ui/ToggleGroup";

const QUESTIONS = ["To save one bill", "If step four fails", "To run it"];

const designs = {
  "As built": {
    answers: ["1 service, 1 commit", "The database rolls back", "1 process, 1 database"],
    Art: OneServiceArt,
  },
  "As microservices": {
    answers: ["5 services, 5 commits", "Undo three steps by hand", "5 deploys, a queue, tracing"],
    Art: FiveServicesArt,
  },
};
const names = Object.keys(designs);

const MonolithChoice = () => {
  const [name, setName] = useState(names[0]);
  const { answers, Art } = designs[name];

  return (
    <section id="monolith" className="panel" style={{ "--tint": "#FFF0C4" }}>
      <div className="choice">
        <div>
          <Heading>Why not microservices?</Heading>
          <p className="lead">
            One bill touches five collections, and they must agree. Inside one service, the database guarantees that.
            Across five, I would have to.
          </p>
          <ToggleGroup className="choice__toggle" label="Compare" options={names} value={name} onChange={setName} />
          <dl className="choice__answers" aria-live="polite">
            {QUESTIONS.map((question, index) => (
              <div key={question}>
                <dt>{question}</dt>
                <dd>{answers[index]}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="choice__art">
          <div key={name} className="enter">
            <Art />
          </div>
        </div>
      </div>
      <p className="choice__note">
        When it does need splitting, PDFs, Excel and email go first. They are slow, and none of them is part of a
        bill’s transaction.
      </p>
    </section>
  );
};

export default MonolithChoice;
