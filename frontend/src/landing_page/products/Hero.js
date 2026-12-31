import React from "react";

function Hero() {
  return (
    <div className="container mt-5 p-5">
      <div className="row text-center mt-5 p-5">
        <h3 className="mb-5">TradeFlow Products</h3>
        <h4 className="mb-5" style={{ fontWeight: "400" }}>
          Sleek, modern, and intuitive trading platforms
        </h4>
        <p>
          Check out our{" "}
          <a href="" style={{ textDecoration: "none" }}>
            investment offerings →
          </a>
        </p>
      </div>
    </div>
  );
}

export default Hero;
