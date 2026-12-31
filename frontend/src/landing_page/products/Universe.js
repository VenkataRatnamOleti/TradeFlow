import React from "react";
import Platform from "./Platform";
import { Link } from "react-router-dom";

function Universe() {
  return (
    <div className="container mt-5 p-5">
      <div
        className="row text-center mt-5 p-5"
        style={{ marginRight: "12rem", marginLeft: "12rem" }}
      >
        <h3 className="mb-5">TradeFlow Universe</h3>
        <h4 className="mb-5 mt-5 pb-5" style={{ fontWeight: "400" }}>
          Extend your trading and investment experience even further with our
          partner platforms
        </h4>
        <div className="row mt-5">
          <div className="row mt-5 pt-5">
            <div className="col">
              <Platform
                imgUrl="/images/zerodhaFundhouse.png"
                desc="Our asset management venture
that is creating simple and transparent index
funds to help you save for your goals."
              />
            </div>
            <div className="col">
              <Platform
                imgUrl="/images/sensibullLogo.svg"
                desc="Options trading platform that lets you
create strategies, analyze positions, and examine
data points like open interest, FII/DII, and more."
              />
            </div>
            <div className="col">
              <Platform
                imgUrl="/images/streakLogo.png"
                desc="Systematic trading platform
that allows you to create and backtest
strategies without coding."
              />
            </div>
          </div>
          <div className="row mt-5 pt-5">
            <div className="col">
              <Platform
                imgUrl="/images/smallcaseLogo.png"
                desc="Thematic investing platform
that helps you invest in diversified
baskets of stocks on ETFs."
              />
            </div>
            <div className="col">
              <Platform
                imgUrl="/images/goldenpiLogo.png"
                desc="Investment research platform
that offers detailed insights on stocks,
sectors, supply chains, and more."
              />
            </div>
            <div className="col">
              <Platform
                imgUrl="/images/dittoLogo.png"
                desc="Personalized advice on life
and health insurance. No spam
and no mis-selling."
              />
            </div>
          </div>
        </div>
        <Link to="/signup" aria-current="page">
          <button className="p-3 btn btn-solid theme-primary mt-5">
            Sign up for free
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Universe;
