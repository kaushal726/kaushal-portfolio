import { useRef, useState } from "react";
import Heading from "../../components/ui/Heading";
import Icon from "../../components/ui/Icon";
import { shopDay } from "../../content/ebillxRules";
import { useSeen } from "../../hooks/useSeen";
import "../../styles/till.css";

const Receipt = ({ title, text, example, result }) => (
  <article className="receipt">
    <h3>{title}</h3>
    <p>{text}</p>
    <dl>
      {example.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
      <div className="receipt__result">
        <dt>{result[0]}</dt>
        <dd>{result[1]}</dd>
      </div>
    </dl>
    <p className="receipt__end">Example amounts</p>
  </article>
);

/** A till: each key prints the receipt for one thing that happens in a shop. */
const ShopDay = () => {
  const [open, setOpen] = useState(0);
  const tillRef = useRef(null);
  const seen = useSeen(tillRef); // the first receipt waits for someone to watch it print

  return (
    <section id="shop" className="panel panel--butter">
      <Heading>What the shop needs from it</Heading>
      <p className="lead wide-only">
        Billing, stock, dues and salaries sound simple until the numbers have to agree. Press a key to see the rule I
        wrote for it.
      </p>
      <div ref={tillRef} className="till">
        <div className="till__keys" role="group" aria-label="What happens in the shop">
          {shopDay.map(({ title, short, icon }, index) => (
            <button key={title} type="button" aria-pressed={index === open} onClick={() => setOpen(index)}>
              <Icon name={icon} size={26} />
              {short}
            </button>
          ))}
        </div>
        <div className="till__printer">
          <div className="till__slot">
            <span>{String(open + 1).padStart(2, "0")}</span>
            <i key={open} />
          </div>
          <div className="till__paper" aria-live="polite">
            {seen && <Receipt key={open} {...shopDay[open]} />}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShopDay;
