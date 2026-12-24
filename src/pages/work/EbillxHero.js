import PageHero from "../../components/layout/PageHero";
import ButtonLink from "../../components/ui/ButtonLink";
import RollingNumber from "../../components/ui/RollingNumber";
import { sayings } from "../../content/liveBill";
import { links, routes } from "../../content/site";
import { useLiveBill } from "../../hooks/useLiveBill";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { PHONE } from "../../lib/media";
import BillSheet from "./BillSheet";
import "../../styles/ebillxHero.css";

const Facts = ({ facts }) => (
  <ul className="ebx__facts" aria-label="What one saved bill changes">
    {facts.map(({ name, value, isMoney, isNew }) => (
      <li key={name} className={isNew ? "is-new" : ""}>
        <strong>
          <RollingNumber value={value} isMoney={isMoney} />
        </strong>
        {name}
      </li>
    ))}
  </ul>
);

/** On a phone the bill itself shows what is being written, one thing at a time. */
const Writing = ({ facts, step }) => {
  const { name, value, isMoney } = facts[Math.min(step, facts.length) - 1];
  return (
    <>
      <span>
        {name}
        <small>
          {Math.min(step, facts.length)} of {facts.length}
        </small>
      </span>
      <strong>
        <RollingNumber value={value} isMoney={isMoney} />
      </strong>
    </>
  );
};

const sayingFor = ({ justSaved, letGo }) => {
  if (justSaved) return sayings.saved;
  return letGo ? sayings.letGo : sayings.idle;
};

/** The top of Work: a bill to make and save, and the five things in the database that one save changes. */
const EbillxHero = () => {
  const isPhone = useMediaQuery(PHONE);
  const bill = useLiveBill();
  const { number, stock, quantities, change, facts, step, progress, torn, dropTorn, holdHandlers } = bill;

  return (
    <PageHero className="ebx">
      <div className="ebx__say">
        <h1>e‑BillX</h1>
        <p className="ebx__line">I built the backend that runs a whole shop. Go on, make a bill.</p>
        <div className="row ebx__links">
          <ButtonLink to={routes.ebillx} icon="arrowRight">
            Open the architecture
          </ButtonLink>
          <ButtonLink href={links.ebillxDemo} icon="arrowOut" light>
            Live demo
          </ButtonLink>
        </div>
      </div>
      <div className="ebx__pad">
        <BillSheet
          key={number}
          number={number}
          quantities={quantities}
          stock={stock}
          onChange={change}
          locked={step > 0}
          writing={isPhone && step > 0 ? <Writing facts={facts} step={step} /> : undefined}
        >
          <button type="button" className="live-bill__save" style={{ "--filled": progress }} {...holdHandlers}>
            <span>Hold to save</span>
          </button>
          <p className="live-bill__says" aria-live="polite">
            {sayingFor(bill)}
          </p>
        </BillSheet>
        {torn && (
          <BillSheet
            key={`torn-${torn.number}`}
            number={torn.number}
            quantities={torn.quantities}
            className="is-torn"
            aria-hidden="true"
            onAnimationEnd={(event) => event.target === event.currentTarget && dropTorn()}
          >
            <i className="live-bill__stamp">Saved</i>
          </BillSheet>
        )}
      </div>
      {!isPhone && <Facts facts={facts} />}
    </PageHero>
  );
};

export default EbillxHero;
