import React from "react";

function Education() {
  return (
    <div className="container mt-5 mb-5">
      <div className="row mt-5 p-10">
        <div className="col d-flex">
          <img src="images/education.svg" className="m-auto" style={{width: "70%"}}/>
        </div>
        <div className="col mt-5 p-10">
          <h3 className="p-5">Free and open market education</h3>
          <p className="p-5">
            Varsity, the largest online stock market education book in the world
            covering everything from the basics to advanced trading.
          </p>
          <a href="" className="p-5">
            Varsity <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
          </a>
          <p className="p-5">
            TradingQ&A, the most active trading and investment community in
            India for all your market related queries.
          </p>
          <a href="" className="p-5">
            TradingQ&A <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Education;
