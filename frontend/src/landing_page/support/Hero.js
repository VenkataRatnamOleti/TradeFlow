import React from "react";

function Hero() {
  return (
    <div
      className="container-fluid"
      id="supportHero"
      style={{ backgroundColor: "rgb(56,126,209)" }}
    >
      <div id="supportWrapper" className="p-5 mb-5 mt-5">
        <h4>Support Portal</h4>
        <h6>Track Tickets</h6>
      </div>
      <div className="row p-5 mb-5 mt-5">
        <div className="col-5">
          <h3 className="mb-5 pb-5">
            Search for an answer or browse help topics to create a ticket
          </h3>
          <input
            type="text"
            placeholder="Eg: how do i activate F&O, why is my order getting rejected .."
            className="mb-5 pb-5"
          />
          <div>
            <a href="">Track account opening</a>
            <a href="">Track segment activation</a>
            <a href="">Intraday margins</a>
            <a href="">Kite user manual</a>
          </div>
        </div>
        <div className="col-3"></div>
        <div className="col-4">
          <h3>Featured</h3>
          <ol>
            <li>
              <a href="">Current Takeovers and Delisting - January 2024</a>
            </li>
            <li>
              <a href="">Latest Intraday leverages - MIS & CO</a>
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
}

export default Hero;
