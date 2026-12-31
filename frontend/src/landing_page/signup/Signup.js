import React, { useState } from "react";
import "./Signup.css";
import axios from "axios";
import { toast } from "react-toastify";

function Signup() {
  const [inputValue, setInputValue] = useState({
    email: "",
    password: "",
  });
  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setInputValue({
      ...inputValue,
      [name]: value,
    });
  };

  const handleError = (err) =>
    toast.error(err, {
      position: "bottom-left",
    });

  const handleSuccess = (msg) =>
    toast.success(msg, {
      position: "bottom-left",
    });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(
        "http://localhost:8080/login",
        {
          ...inputValue,
        },
        { withCredentials: true },
      );
      console.log(data);
      const { success, message } = data;
      if (success) {
        handleSuccess(message);
        setTimeout(() => {
          window.location.href = "http://localhost:3001";
        }, 1000);
      } else {
        handleError(message);
      }
    } catch (error) {
      console.log(error);
    }
    setInputValue({
      ...inputValue,
      email: "",
      password: "",
    });
  };

  return (
    <div className="container pt-10 mt-5">
      <div
        className="row pt-10 mt-5 mb-5 pb-10"
        style={{ marginRight: "9rem", marginLeft: "9rem" }}
      >
        <div className="col">
          <img src="/images/signup.png" alt="signup.png"/>
        </div>
        <div className="col ps-5 ms-5">
          <h1 className="fs-1" style={{ color: "black" }}>
            Signup now
          </h1>
          <h4 className="gray">Or track your existing application</h4>
          <form
            className="form-control"
            data-bs-theme="light"
            style={{ verticalAlign: "middle" }}
          >
            <label className="form-label me-5 mt-3">Email</label>
            <input
              type="email"
              name="email"
              class="form-control"
              required
              placeholder="Enter your Email"
              onChange={handleOnChange}
            />
            <label className="form-label me-5 mt-3">Password</label>
            <input
              type="password"
              name="password"
              class="form-control"
              required
              placeholder="Enter your Password"
              onChange={handleOnChange}
            />
          </form>
          <p className="mb-5 pb-5">You will receive an OTP on this email</p>
          <button className="continueBtn mb-5 pb-5" onClick={handleSubmit}>
            Continue
          </button>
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
