import React from "react";
import "./LeftSection.css";

function LeftSection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  playStore,
  appStore,
}) {
  return (
    <div className="container">
      <div className="row align-items-center" style={{ marginRight: "9rem", marginLeft: "9rem" }}>
        <div className="col">
          <img src={imageURL} style={{ width: "80%" }} />
        </div>
        <div className="col short">
          <h3>{productName}</h3>
          <p>{productDescription}</p>
          <div className="row mb-5">
            <div className="col-4">
              <a href="">{tryDemo} →</a>
            </div>
            <div className="col">
              <a href="">{learnMore} →</a>
            </div>
          </div>
          <div className="row">
            <div className="col-4">
              <img src={playStore} className="h-45"/>
            </div>
            <div className="col">
              <img src={appStore} className="h-45"/>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
