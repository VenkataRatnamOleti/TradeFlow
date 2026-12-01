import React from "react";
import "./Awards.css";
function Awards() {
  return (
    <div className="container mt-5 mb-5">
      <div className="row">
        <div className="col p-5">
          <img src="./images/largestBroker.svg" />
        </div>
        <div className="col info p-5">
          <div className="row mt-3">
            <h1 className="mb-5">Largest stock broker in India</h1>
            <p>
              2+ million TradeFlow clients contribute to over 15% of all retail
              order volumes in India daily by trading and investing in:
            </p>
          </div>
          <div className="row">
            <div className="col me-12">
              <ul>
                <li>
                  <p>Futures & Options </p>
                </li>
                <li>
                  <p>Commodity derivatives</p>
                </li>
                <li>
                  <p>Currency derivatives</p>
                </li>
              </ul>
            </div>
            <div className="col me-12">
              <ul>
                <li>
                  <p>Stock & IPOs</p>
                </li>
                <li>
                  <p>Direct Mutual Funds</p>
                </li>
                <li>
                  <p>Bonds and Govt. Securities</p>
                </li>
              </ul>
            </div>
          </div>
          <img src="images/pressLogos.png" className="w-75" />
        </div>
      </div>
    </div>
  );
}

export default Awards;
