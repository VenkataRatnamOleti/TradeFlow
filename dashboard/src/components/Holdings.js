import React, { useState, useEffect } from "react";
import axios from "axios";
import { VerticalBarChart } from "./VerticalBarChart";

const Holdings = ({ user }) => {
  const labels = user.holdings.map((stock) => stock["name"]);

  const data = {
    labels,
    datasets: [
      {
        label: "Stock Price",
        data: user.holdings.map((stock) => stock.price),
        backgroundColor: "rgba(42, 156, 255, 0.86)",
      },
    ],
  };
  return (
    <>
      <h3 className="title">Holdings ({user.holdings.length})</h3>

      <div className="order-table">
        <table>
          <tr>
            <th>Instrument</th>
            <th>Qty.</th>
            <th>Avg. cost</th>
            <th>LTP</th>
            <th>Cur. val</th>
            <th>P&L</th>
            <th>Net chg.</th>
            <th>Day chg.</th>
          </tr>

          {user.holdings.map((stock, index) => {
            const currVal = stock.price * stock.qty;
            const isProfit = currVal - stock.avg * stock.qty >= 0.0;
            const profitClass = isProfit ? "profit" : "loss";
            const dayClass = stock.isLoss ? "loss" : "profit";

            return (
              <tr key={index}>
                <td>{stock.name}</td>
                <td>{stock.qty}</td>
                <td>{stock.avg.toFixed(2)}</td>
                <td>{stock.price.toFixed(2)}</td>
                <td>{currVal.toFixed(2)}</td>
                <td className={profitClass}>
                  {(currVal - stock.avg * stock.qty).toFixed(2)}
                </td>
                <td className={profitClass}>{stock.net}</td>
                <td className={dayClass}>{stock.day}</td>
              </tr>
            );
          })}
        </table>
      </div>

      <div className="row">
        <div className="col">
          <h5>{user.holdingsSummary.totalInvestment}</h5>
          <p>Total investment</p>
        </div>
        <div className="col">
          <h5>{user.holdingsSummary.currentValue}</h5>
          <p>Current value</p>
        </div>
        <div className="col">
          <h5>{user.holdingsSummary.totalPnL}</h5>
          <p>P&L</p>
        </div>
      </div>
      <div className="row">
        <VerticalBarChart data={data} />
      </div>
    </>
  );
};

export default Holdings;
