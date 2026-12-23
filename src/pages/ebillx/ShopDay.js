import Heading from "../../components/ui/Heading";
import PhoneList from "../../components/ui/PhoneList";
import { shopDay } from "../../content/ebillxRules";

const Example = ({ example, result }) => (
  <dl className="rule__example">
    {example.map(([label, value]) => (
      <div key={label}>
        <dt>{label}</dt>
        <dd>{value}</dd>
      </div>
    ))}
    <div className="rule__result">
      <dt>{result[0]}</dt>
      <dd>{result[1]}</dd>
    </div>
  </dl>
);

const RuleSheet = ({ text, ...rule }) => (
  <>
    <p>{text}</p>
    <Example {...rule} />
  </>
);

const ShopDay = () => (
  <section id="shop" className="panel" style={{ "--tint": "#E9E4FF" }}>
    <Heading>What the shop needs from it</Heading>
    <p className="lead wide-only">
      Billing, stock, dues and salaries sound simple until the numbers have to agree. These are the rules I wrote.
    </p>
    <PhoneList items={shopDay} limit={4} renderSheet={(rule) => <RuleSheet {...rule} />}>
      <div className="rules">
        {shopDay.map((rule) => (
          <article key={rule.title} className="card rule" data-reveal>
            <h3 className="subtitle">{rule.title}</h3>
            <p className="card__text">{rule.text}</p>
            <Example {...rule} />
          </article>
        ))}
      </div>
    </PhoneList>
    <p className="rules__note wide-only">Example amounts</p>
  </section>
);

export default ShopDay;
