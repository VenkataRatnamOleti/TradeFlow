import React, { useState } from "react";
import { Link } from "react-router-dom";
import Buy from "./Buy";

const Orders = () => {
  const [isGetActive, setIsGetActive] = useState(false);
  const handleGetActive = (index) => {
    setIsGetActive(!isGetActive);
  };
  return (
    <div className="orders">
      <div className="no-orders">
        <p>You haven't placed any orders today</p>

        <Link onClick={handleGetActive} className="btn">
          Get started
        </Link>
      {isGetActive && <Buy method={handleGetActive} />}

      </div>
    </div>
  );
};

export default Orders;
