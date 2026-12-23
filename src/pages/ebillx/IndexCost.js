import { useState } from "react";
import { inIndianDigits } from "../../lib/money";

const PRODUCTS_PER_SHOP = 500;
const MOST_SHOPS = 1000;
const THINNEST = 0.4; // percent, so the bar never disappears

const Bar = ({ label, reads, color }) => {
  const share = (reads / (PRODUCTS_PER_SHOP * MOST_SHOPS)) * 100;
  return (
    <div className="cost">
      <div>
        <span>{label}</span>
        <b>{inIndianDigits(reads)} read</b>
      </div>
      <div className="cost__track">
        <div style={{ width: `${Math.max(THINNEST, share)}%`, background: color }} />
      </div>
    </div>
  );
};

const IndexCost = () => {
  const [shops, setShops] = useState(200);

  return (
    <div className="card index-cost">
      <div>
        <h3>Why the shop id comes first</h3>
        <p>Listing one shop’s products should cost the same on day one and with a thousand neighbours.</p>
      </div>
      <div>
        <label htmlFor="shops">
          <span>Shops on the platform</span>
          <span>{inIndianDigits(shops)}</span>
        </label>
        <input
          id="shops"
          className="range"
          type="range"
          min="1"
          max={MOST_SHOPS}
          value={shops}
          onChange={(event) => setShops(Number(event.target.value))}
        />
        <Bar label="Without the index" reads={shops * PRODUCTS_PER_SHOP} color="#D3354A" />
        <Bar label="With it" reads={PRODUCTS_PER_SHOP} color="#1F8F4E" />
        <p className="index-cost__note">Worked example, with {PRODUCTS_PER_SHOP} products in each shop.</p>
      </div>
    </div>
  );
};

export default IndexCost;
