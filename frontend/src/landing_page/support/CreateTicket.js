import React from "react";

function CreateTicket() {
  return (
    <div className="container">
      <div className="row mb-5 pb-5" style={{ paddingLeft: "10rem" }}>
        <h3>To create a ticket, select a relevant topic</h3>
      </div>
      <div className="row mt-5 pt-5">
        <div className="col">
          <h5 style={{ paddingLeft: "10rem" }}>
            <i class="fa fa-plus-circle" aria-hidden="true"></i> &nbsp; Account
            Opening
          </h5>
          <div
            className="row mt-5 pt-5"
            style={{ paddingLeft: "10rem", lineHeight: "2.5" }}
          >
            <a href="">Online Account Opening</a>
            <a href="">Offline Account Opening</a>
            <a href="">Company, Partnership and HUF Account Opening</a>
            <a href="">NRI Account Opening</a>
            <a href="">Charges at TradeFlow</a>
            <a href="">TradeFlow IDFC FIRST Bank 3-in-1 Account</a>
            <a href="">Getting Started</a>
          </div>
        </div>
        <div className="col">
          <h5 style={{ paddingLeft: "10rem" }}>
            <i class="fa fa-user" aria-hidden="true"></i> &nbsp;Your TradeFlow
            Account
          </h5>
          <div
            className="row mt-5 pt-5"
            style={{ paddingLeft: "10rem", lineHeight: "2.5" }}
          >
            <a href="">Login Credentials</a>
            <a href="">Account Modification and Segment Addition</a>
            <a href="">DP ID and bank details</a>
            <a href="">Your Profile</a>
            <a href="">Transfer and conversion of shares</a>
          </div>
        </div>
        <div className="col">
          <h5 style={{ paddingLeft: "10rem" }}>
            <i class="fa fa-bar-chart" aria-hidden="true"></i>&nbsp;Your
            TradeFlow Account
          </h5>
          <div
            className="row mt-5 pt-5"
            style={{ paddingLeft: "10rem", lineHeight: "2.5" }}
          >
            <a href="">Margin/leverage, Product and Order types</a>
            <a href="">Kite Web and Mobile</a>
            <a href="">Trading FAQs</a>
            <a href="">Corporate Actions</a>
            <a href="">Sentiniel</a>
            <a href="">Kite API</a>
            <a href="">Pi and other platforms</a>
            <a href="">Stockreports+</a>
            <a href="">GTT</a>
          </div>
        </div>
      </div>
      <div className="row mt-5 pt-5">
        <div className="col">
          <h5 style={{ paddingLeft: "10rem" }}>
            <i class="fa fa-credit-card" aria-hidden="true"></i>&nbsp; Funds
          </h5>
          <div
            className="row mt-5 pt-5"
            style={{ paddingLeft: "10rem", lineHeight: "2.5" }}
          >
            <a href="">Online Account Opening</a>
            <a href="">Offline Account Opening</a>
            <a href="">Company, Partnership and HUF Account Opening</a>
            <a href="">NRI Account Opening</a>
            <a href="">Charges at TradeFlow</a>
            <a href="">TradeFlow IDFC FIRST Bank 3-in-1 Account</a>
            <a href="">Getting Started</a>
          </div>
        </div>
        <div className="col">
          <h5 style={{ paddingLeft: "10rem" }}>
            <i class="fa fa-circle-thin" aria-hidden="true"></i>&nbsp; Coin
          </h5>
          <div
            className="row mt-5 pt-5"
            style={{ paddingLeft: "10rem", lineHeight: "2.5" }}
          >
            <a href="">Understanding Mutual Funds</a>
            <a href="">About Coin</a>
            <a href="">Buying and Selling through Coin</a>
            <a href="">Starting an SIP</a>
            <a href="">Managing your Portfolio</a>
            <a href="">Coin App</a>
            <a href="">Moving to Coin</a>
            <a href="">Government Securities</a>
          </div>
        </div>
        <div className="col">
          <h5 style={{ paddingLeft: "10rem" }}>
            <i class="fa fa-circle-o-notch" aria-hidden="true"></i>&nbsp;
            Console
          </h5>
          <div
            className="row mt-5 pt-5"
            style={{ paddingLeft: "10rem", lineHeight: "2.5" }}
          >
            <a href="">Reports</a>
            <a href="">Ledger</a>
            <a href="">Portfolio</a>
            <a href="">60 Day Challenge</a>
            <a href="">IPO</a>
            <a href="">Referral Program</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateTicket;
