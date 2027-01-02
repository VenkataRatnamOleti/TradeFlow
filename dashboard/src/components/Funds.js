import React, { useState } from "react";
import { Link } from "react-router-dom";
import WithdrawFunds from "./WithdrawFunds";
import AddFunds from "./AddFunds";

const Funds = ({ user }) => {
  const [isAddActive, setIsAddActive] = useState(false);
  const [isWithdrawActive, setIsWithdrawActive] = useState(false);

  const handleAdd = (e) => {
    setIsAddActive(!isAddActive);
  };

  const handleWithdraw = (e) => {
    setIsWithdrawActive(!isWithdrawActive);
  };

  return (
    <>
      <div className="funds">
        <p>Instant, zero-cost fund transfers with UPI </p>
        <Link className="btn btn-green" onClick={handleAdd}>
          Add funds
        </Link>
        <Link className="btn btn-blue" onClick={handleWithdraw}>
          Withdraw
        </Link>
      </div>
      <div className="row">
        <div className="col">
          <span>
            <h3>Equity</h3>
          </span>

          <div className="table">
            <div className="data">
              <p>Available margin</p>
              <p className="imp colored">{user.availableBalance}</p>
            </div>
            <div className="data">
              <p>Used margin</p>
              <p className="imp">
                {user.positionsSummary?.totalInvestment || 0}
              </p>
            </div>
            <div className="data">
              <p>Available cash</p>
              <p className="imp">{user.availableBalance}</p>
            </div>
            <hr />
            <div className="data">
              <p>Opening Balance</p>
              <p>{user.totalAddedMoney}</p>
            </div>
            <div className="data">
              <p>Opening Balance</p>
              <p>{user.availableBalance}</p>
            </div>
            <div className="data">
              <p>Payin</p>
              <p>{user.totalAddedMoney}</p>
            </div>
            <div className="data">
              <p>SPAN</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Delivery margin</p>
              <p>{user.holdingsSummary?.totalInvestment || 0}</p>
            </div>
            <div className="data">
              <p>Exposure</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Options premium</p>
              <p>{user.positionsSummary?.totalPnL || 0}</p>
            </div>
            <hr />
            <div className="data">
              <p>Collateral (Liquid funds)</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Collateral (Equity)</p>
              <p>{user.holdingsSummary?.currentValue || 0}</p>
            </div>
            <div className="data">
              <p>Total Collateral</p>
              <p>{user.holdingsSummary?.currentValue || 0}</p>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="commodity">
            <p>You don't have a commodity account</p>
            <Link className="btn btn-blue">Open Account</Link>
          </div>
        </div>
      </div>
      {isAddActive && <AddFunds handleAdd={handleAdd} />}
      {isWithdrawActive && <WithdrawFunds handleWithdraw={handleWithdraw} />}
    </>
  );
};

export default Funds;
