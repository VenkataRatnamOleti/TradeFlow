import React from "react";
import { Link } from "react-router-dom";
import "./OpenAccount.css";

function OpenAccount() {
  return (
    <div className="container mt-5 mb-5">
      <div className="row text-center">
        <h3 className="mt-5 mb-5 fs-5">Open a TradeFlow account</h3>
        <p className="mt-5 mb-5">
          Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and
          F&O trades.
        </p>
        <Link to="/signup" aria-current="page">
          <button className="p-3 btn btn-solid theme-primary mt-5">
            Sign up for free
          </button>
        </Link>
      </div>
    </div>
  );
}

export default OpenAccount;
