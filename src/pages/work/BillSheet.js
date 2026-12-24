import Icon from "../../components/ui/Icon";
import RollingNumber from "../../components/ui/RollingNumber";
import { goods } from "../../content/liveBill";
import { totalsOf } from "../../lib/liveBill";
import { inIndianDigits } from "../../lib/money";

/** One bill on paper. Without `onChange` it can only be read. `children` go under the total. */
const BillSheet = ({
  number,
  quantities,
  stock,
  onChange,
  locked = false,
  writing,
  className = "",
  children,
  ...rest
}) => {
  const { gst, total } = totalsOf(quantities);

  return (
    <div className={`live-bill ${className}`} {...rest}>
      <p className="live-bill__top">
        <b>Bill no. {number}</b>
        <span>Sample shop</span>
      </p>
      <ul>
        {goods.map(({ name, price }, index) => (
          <li key={name} className={quantities[index] ? "" : "is-none"}>
            <span className="live-bill__name">
              <b>{name}</b>₹{price}
            </span>
            <span className="live-bill__count">
              <button
                type="button"
                aria-label={`One less ${name}`}
                disabled={!onChange || locked || !quantities[index]}
                onClick={() => onChange(index, -1)}
              >
                <Icon name="minus" size={18} stroke={3} />
              </button>
              <b>{quantities[index]}</b>
              <button
                type="button"
                aria-label={`One more ${name}`}
                disabled={!onChange || locked || quantities[index] >= stock[index]}
                onClick={() => onChange(index, 1)}
              >
                <Icon name="plus" size={18} stroke={3} />
              </button>
            </span>
            <span className="live-bill__amount">₹{inIndianDigits(price * quantities[index])}</span>
          </li>
        ))}
      </ul>
      <div className="live-bill__sum">
        {writing ?? (
          <>
            <span>
              Total
              <small>with 5% GST, ₹{inIndianDigits(gst)}</small>
            </span>
            <strong>
              <RollingNumber value={total} isMoney />
            </strong>
          </>
        )}
      </div>
      {children}
    </div>
  );
};

export default BillSheet;
