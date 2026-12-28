import React from "react";
import Platform from "./Platform";
const Apps = () => {
  return (
    <div className="container ms-5">
      <h1>Apps</h1>
      <div className="row  mt-5 pt-5">
        <div className="col">
          <Platform
            imgUrl="/images/zerodhaFundhouse.png"
            desc="TradeFlow Fundhouse"
          />
        </div>
        <div className="col">
          <Platform imgUrl="/images/sensibullLogo.svg" desc="Sensibull" />
        </div>
        <div className="col">
          <Platform imgUrl="/images/streakLogo.png" desc="Streak" />
        </div>
      </div>
      <div className="row mt-5 pt-5">
        <div className="col">
          <Platform imgUrl="/images/smallcaseLogo.png" desc="SmallCase" />
        </div>
        <div className="col">
          <Platform imgUrl="/images/goldenpiLogo.png" desc="GoldenPi" />
        </div>
        <div className="col">
          <Platform imgUrl="/images/dittoLogo.png" desc="Ditto" />
        </div>
      </div>
    </div>
  );
};

export default Apps;
