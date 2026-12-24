import React from "react";
import Charge from "./Charge";

function Hero() {
  return (
    <div className="container text-center mt-5 pt-5">
      <div className="row mt-5 pt-5">
        <h2>Charges</h2>
        <p>List of all charges and taxes</p>
      </div>
      <div className="row">
        <Charge
          imgUrl="/images/pricing0.svg"
          title="Free equity delivery"
          desc="All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage."
        />
        <Charge
          imgUrl="/images/intradayTrades.svg"
          title="Intraday and F&O trades"
          desc="Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades."
        />
        <Charge
          imgUrl="/images/pricing0.svg"
          title="Free direct MF"
          desc="All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges."
        />
      </div>
    </div>
  );
}

export default Hero;
