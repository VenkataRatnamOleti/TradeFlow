import React from "react";
import "./Signup.css";
function Signup() {
  return (
    <div className="container pt-10 mt-5">
      <div
        className="row pt-10 mt-5 mb-5 pb-10"
        style={{ marginRight: "9rem", marginLeft: "9rem" }}
      >
        <div className="col">
          <img src="/images/signup.png" />
        </div>
        <div className="col ps-5 ms-5">
          <h1 className="fs-1" style={{ color: "black" }}>
            Signup now
          </h1>
          <h4 className="gray">Or track your existing application</h4>
          <form
            className="form-control"
            for="username"
            data-bs-theme="light"
            style={{ verticalAlign: "middle" }}
          >
            <label className="form-label me-5 mt-3">Email</label>
            <input
              type="text"
              name="username"
              class="form-control"
              required
              placeholder="Enter your Email"
            />
          </form>
          <p className="mb-5 pb-5">You will receive an OTP on this email</p>
          <button className="continueBtn mb-5 pb-5">Continue</button>
          <h4 className="blue">Want to open an NRI account?</h4>
        </div>
      </div>
      <div className="row text-center mt-5 pt-10">
        <p>
          By submitting your contact details, you authorize Zerodha to contact
          you even if you are registered on DND & conduct online KYC for trading
          & demat account opening as per KRA regulations and PMLA guidelines. To
          learn about the details we collect when you sign up with Zerodha,
          visit our support article.
        </p>
        <p>
          If you are looking to open a HUF, Corporate, Partnership, or NRI
          account, you have to use the offline forms. For help, click here.
        </p>
      </div>
    </div>
  );
}

export default Signup;
