import React, { useState, useEffect } from "react";
import axios from "axios";

const Summary = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const getUser = async () => {
      try {
        const verifyRes = await axios.post(
          "http://localhost:8080/",
          {},
          { withCredentials: true },
        );

        if (verifyRes.data.status) {
          const userId = verifyRes.data._id;

          const { data } = await axios.get(`http://localhost:8080/${userId}`, {
            withCredentials: true,
          });
          setUser(data);
        }
      } catch (error) {
        console.error("Failed to fetch user data:", error);
      }
    };

    getUser();
  }, []);

  if (!user) {
    return <p>Loading summary...</p>;
  }

  const {
    username = "User",
    availableBalance = 0,
    totalAddedMoney = 0,
    holdingsSummary = { totalInvestment: 0, currentValue: 0, totalPnL: 0 },
  } = user;

  const marginsUsed = totalAddedMoney - availableBalance;
  const pnlPercentage =
    holdingsSummary.totalInvestment > 0
      ? (
          (holdingsSummary.totalPnL / holdingsSummary.totalInvestment) *
          100
        ).toFixed(2)
      : "0.00";

  return (
    <>
      <div className="username">
        <h6>Hi, {username}!</h6>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Equity</p>
        </span>

        <div className="data">
          <div className="first">
            <h3>{availableBalance.toLocaleString("en-IN")}</h3>
            <p>Margin available</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Margins used <span>{marginsUsed.toLocaleString("en-IN")}</span>
            </p>
            <p>
              Opening balance{" "}
              <span>{totalAddedMoney.toLocaleString("en-IN")}</span>
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Holdings</p>
        </span>

        <div className="data">
          <div className="first">
            <h3 className={holdingsSummary.totalPnL >= 0 ? "profit" : "loss"}>
              {holdingsSummary.totalPnL.toLocaleString("en-IN")}{" "}
              <small>
                {holdingsSummary.totalPnL >= 0
                  ? `+${pnlPercentage}%`
                  : `${pnlPercentage}%`}
              </small>
            </h3>
            <p>P&L</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Current Value{" "}
              <span>
                {holdingsSummary.currentValue.toLocaleString("en-IN")}
              </span>
            </p>
            <p>
              Investment{" "}
              <span>
                {holdingsSummary.totalInvestment.toLocaleString("en-IN")}
              </span>
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>
    </>
  );
};

export default Summary;
