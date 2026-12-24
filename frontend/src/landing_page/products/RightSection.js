import React from "react";

function RightSection({
  imageURL,
  productName,
  productDescription,
  learnMore,
}) {
  return (
    <div className="container">
      <div className="row align-items-center" style={{ marginRight: "9rem", marginLeft: "9rem" }}>
        <div className="col">
          <h3>{productName}</h3>
          <p className="mt-5 pe-4">{productDescription}</p>
          <div className="row mb-5">
              <a href="">{learnMore} →</a>
          </div>
        </div>
        <div className="col">
          <img src={imageURL} style={{ width: "80%" }} />
        </div>
      </div>
    </div>
  );
}

export default RightSection;
