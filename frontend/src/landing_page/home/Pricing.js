import React from "react";
import "./Pricing.css";

function Pricing() {
  return (
    <div className="container mt-5" style={{width: "1100px"}}>
      <div className="row">
        <div className="col-5">
          <h2 className="mb-5">Unbeatable pricing</h2>
          <p className="mt-5 mb-5">
            We pioneered the concept of discount broking and price transparency
            in India. Flat fees and no hidden charges.
          </p>
          <a href="">
            See pricing{" "}
            <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
          </a>
        </div>
        <div className="col pricing col-7">
          <img src="images/pricing0.svg" />
          <p> Free account opening</p>
          <img src="images/pricingEquity.svg" />
          <p> Free equity delivery and direct mutual funds</p>
          <img src="images/intradayTrades.svg" />
          <p> Intraday and F&O</p>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
