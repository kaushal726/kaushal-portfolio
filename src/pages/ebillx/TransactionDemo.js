import Heading from "../../components/ui/Heading";
import Icon from "../../components/ui/Icon";
import { rupees } from "../../lib/money";
import { billSteps, billTotals, CRASH_STEP, products, useBillDemo } from "./useBillDemo";

const messages = {
  saved: () => "Saved. All six steps went through together.",
  crashed: () => "Crashed at step four. Everything rolled back, so nothing changed.",
  short: ({ shortOf }) => `Stopped. Not enough stock of ${shortOf}.`,
  empty: () => "Add at least one item first.",
};

const messageFor = (state) => {
  if (state.step !== null) return "Working…";
  return state.result ? messages[state.result](state) : "Nothing is saved until the last step.";
};

const stepStatus = (index, { step, result }) => {
  if (result === "saved" || (step !== null && index < step)) return "done";
  if (index === step) return "running";
  if ((result === "crashed" && index === CRASH_STEP) || (result === "short" && index === 0)) return "failed";
  if (result === "crashed" && index < CRASH_STEP) return "undone";
  return "waiting";
};

const BillForm = ({ state, dispatch }) => {
  const { quantities, saved, willCrash, step, result } = state;
  const { gst, total } = billTotals(quantities);

  return (
    <div className="card">
      <h3 className="subtitle">New bill</h3>
      <ul className="bill__items">
        {products.map(({ name, price, gst: rate }, index) => {
          const short = quantities[index] > saved.stock[index] && result !== "saved";
          return (
            <li key={name}>
              <div>
                <b>{name}</b>
                <span className={short ? "bill__stock bill__stock--short" : "bill__stock"}>
                  ₹{price}, GST {rate}%. {saved.stock[index]} in stock
                </span>
              </div>
              <div className="bill__quantity">
                <button
                  type="button"
                  aria-label={`One less ${name}`}
                  onClick={() => dispatch({ type: "change", index, by: -1 })}
                >
                  <Icon name="minus" size={18} />
                </button>
                <b>{quantities[index]}</b>
                <button
                  type="button"
                  aria-label={`One more ${name}`}
                  onClick={() => dispatch({ type: "change", index, by: 1 })}
                >
                  <Icon name="plus" size={18} />
                </button>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="bill__gst">
        <span>GST</span>
        <span>{rupees(gst)}</span>
      </p>
      <p className="bill__total">
        <span>Total</span>
        <span>{rupees(total)}</span>
      </p>
      <div className="row">
        <button
          type="button"
          className="button"
          disabled={step !== null}
          onClick={() => dispatch({ type: "save" })}
        >
          Save bill
        </button>
        <button
          type="button"
          role="switch"
          aria-checked={willCrash}
          className="pill bill__crash"
          onClick={() => dispatch({ type: "toggleCrash" })}
        >
          {willCrash ? "Server will crash" : "Crash halfway"}
        </button>
      </div>
    </div>
  );
};

const Database = ({ saved }) => {
  const facts = [
    ...products.map(({ name }, index) => [name.split(",")[0], `${saved.stock[index]} left`]),
    ["Customer owes", rupees(saved.customerOwes)],
    ["Stock records", saved.stockRecords],
    ["Next bill number", `26‑27/${String(saved.nextBill).padStart(3, "0")}`],
  ];
  return (
    <div className="bill__database wide-only">
      <h3 className="subtitle">In the database</h3>
      <dl>
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

const TransactionDemo = () => {
  const [state, dispatch] = useBillDemo();
  const tone = state.result === "saved" ? "good" : state.result ? "bad" : "calm";

  return (
    <section id="transaction" className="panel panel--dark">
      <Heading>Try to break the transaction</Heading>
      <p className="lead">
        Ask for more than the shop has. Or crash the server halfway and watch what gets saved.
      </p>
      <div className="bill">
        <BillForm state={state} dispatch={dispatch} />
        <div className="bill__steps">
          <ol>
            {billSteps.map((name, index) => (
              <li key={name} className={`bill-step bill-step--${stepStatus(index, state)}`}>
                {name}
              </li>
            ))}
          </ol>
          <p className={`bill__message bill__message--${tone}`} aria-live="polite">
            {messageFor(state)}
          </p>
        </div>
      </div>
      <Database saved={state.saved} />
    </section>
  );
};

export default TransactionDemo;
