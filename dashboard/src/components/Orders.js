import React, { useState } from "react";
import { Link } from "react-router-dom";
import Buy from "./Buy";
import StockSearchList from "./StockSearchList";

const Orders = ({user}) => {
  const [isGetActive, setIsGetActive] = useState(false);
  const [isBuyActive, setIsBuyActive] = useState(false);
  const handleGetActive = (index) => {
    setIsGetActive(!isGetActive);
  };
  const handleIsBuyActive = (index)=>{
    setIsBuyActive(!isBuyActive);
  }
  return (
    <div className="orders">
      <div className="no-orders">
        <p>You haven't placed any orders today</p>

        <Link onClick={handleGetActive} className="btn">
          Get started
        </Link>
        {isBuyActive && <Buy method={handleIsBuyActive} />}
        {isGetActive && (
          <div
            style={{
              zIndex: "4",
              backgroundColor: "rgb(238,238,238)",
              height: "600px",
              overflowY: "auto",
              overflowX: "hidden",
              position: "absolute",
              left:"10px",
              bottom:"10px",
              padding:"1rem"
            }}
          >
            <StockSearchList handleIsBuyActive={handleIsBuyActive}/>
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
