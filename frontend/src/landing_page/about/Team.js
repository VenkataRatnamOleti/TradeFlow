import React from "react";

function Team() {
  return (
    <div className="container">
      <div className="row mb-5">
        <h2 className="text-center mb-5">People</h2>
      </div>
      <div className="row mt-5">
        <div className="col text-center">
          <img
            src="/images/nithinkamath.jpg"
            className="mx-auto d-block img-fluid mb-5"
            style={{ borderRadius: "50%", width: "50%" }}
          />
          <h4 className="mt-5">Nithin Kamath</h4>
          <p className="text-muted">Founder, CEO</p>
        </div>
        <div className="col p-5">
          <div style={{ width: "70%" }}>
            <p>
              Nithin bootstrapped and founded TradeFlow in 2010 to overcome the
              hurdles he faced during his decade long stint as a trader. Today,
              TradeFlow has changed the landscape of the Indian broking
              industry.
            </p>
            <p>
              He is a member of the SEBI Secondary Market Advisory Committee
              (SMAC) and the Market Data Advisory Committee (MDAC).
            </p>
            <p>Playing basketball is his zen.</p>
            <p>Connect on Homepage / TradingQnA / Twitter</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Team;
