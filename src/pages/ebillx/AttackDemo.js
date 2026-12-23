import { useState } from "react";
import Heading from "../../components/ui/Heading";
import Icon from "../../components/ui/Icon";
import PhoneList from "../../components/ui/PhoneList";
import { attacks, notBuiltYet } from "../../content/ebillxSecurity";

// Only the words are replaced on a click. The card, the dark box and the icons stay where they are.
const AttackDetail = ({ name, request, answer, defence }) => (
  <div className="card attack" aria-live="polite">
    <pre className="terminal attack__request">
      <div key={name} className="swap">
        {request}
        <hr />
        <b className="code-yellow">{answer}</b>
      </div>
    </pre>
    <ul className="attack__defence">
      {defence.map((point, index) => (
        <li key={index}>
          <Icon name="shield" size={24} />
          <span key={name} className="swap">
            {point}
          </span>
        </li>
      ))}
    </ul>
  </div>
);

const attackTiles = attacks.map((attack) => ({ ...attack, title: attack.name }));

const STILL_TO_BUILD = "Still to build";
const gapsRow = [{ title: STILL_TO_BUILD, note: "What it doesn’t have yet", icon: "plus", color: "#fff" }];

const GapsSheet = () => (
  <dl className="sheet-facts">
    {notBuiltYet.map(({ title, text }) => (
      <div key={title}>
        <dt>{title}</dt>
        <dd>{text}</dd>
      </div>
    ))}
  </dl>
);

const NotBuiltYet = () => (
  <PhoneList items={gapsRow} renderSheet={() => <GapsSheet />}>
    <div className="gaps">
      <h3 className="gaps__title">{STILL_TO_BUILD}</h3>
      <ul>
        {notBuiltYet.map(({ title, text }) => (
          <li key={title} data-reveal>
            <b>{title}</b>
            <span>{text}</span>
          </li>
        ))}
      </ul>
    </div>
  </PhoneList>
);

const AttackDemo = () => {
  const [current, setCurrent] = useState(0);

  return (
    <section id="security" className="panel" style={{ "--tint": "#FFDDE6" }}>
      <Heading>If someone tries to break in</Heading>
      <p className="lead wide-only">Pick a case to see the API’s real answer, and what keeps the shop safe.</p>
      <PhoneList items={attackTiles} look="tiles" limit={4} renderSheet={(attack) => <AttackDetail {...attack} />}>
        <div className="attacks">
          <div className="attacks__list" role="group" aria-label="Cases" style={{ "--current": current, "--count": attacks.length }}>
            {attacks.map(({ name }, index) => (
              <button key={name} type="button" aria-pressed={index === current} onClick={() => setCurrent(index)}>
                {name}
              </button>
            ))}
          </div>
          <AttackDetail {...attacks[current]} />
        </div>
      </PhoneList>
      <NotBuiltYet />
    </section>
  );
};

export default AttackDemo;
