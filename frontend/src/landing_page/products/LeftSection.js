import React from "react";

function LeftSection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  playStore,
  appStore,
}) {
  return <div className="container">
    <div className="row">
      <div className="col">
        <img src={imageURL} />
      </div>
      <div className="col">
        <h3>{productName}</h3>
        <p>{productDescription}</p>
        <div className="row d-flex flex-row">
          <a href="">{tryDemo}</a>
          <a href="">{learnMore}</a>
        </div>
        <div className="row">
          <img src={playStore} />
          <img src={appStore} />
        </div>
      </div>
    </div>
  </div>;
}

export default LeftSection;
