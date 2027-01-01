import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Signup.css";
import axios from "axios";
import { toast } from "react-toastify";

function Signup() {
  const [inputValue, setInputValue] = useState({
    username: "",
    email: "",
    phone: "",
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
        "http://localhost:8080/signup",
        {
          ...inputValue,
        },
        { withCredentials: true },
      );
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
      username: "",
      email: "",
      phone: "",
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
          <img src="/images/signup.png" alt="signup.png" />
        </div>
        <div className="col ps-5 ms-5">
          <h1 className="fs-1" style={{ color: "black" }}>
            Signup now
          </h1>
          <h4 className="gray">Or track your existing application</h4>
          <form data-bs-theme="light" style={{ verticalAlign: "middle" }}>
            <div class="input-group mb-3">
              <span class="input-group-text" id="basic-addon1">
                @
              </span>
              <input
                type="text"
                name="username"
                class="form-control"
                placeholder="Username"
                aria-label="Username"
                aria-describedby="basic-addon1"
                onChange={handleOnChange}
              />
            </div>

            <div class="input-group mb-3">
              <span class="input-group-text" id="basic-addon1">
                +91
              </span>
              <input
                type="text"
                class="form-control"
                name="phone"
                placeholder="Phone"
                aria-label="Phone"
                aria-describedby="basic-addon2"
                onChange={handleOnChange}
              />
            </div>

            <div class="input-group mb-3">
              <input
                type="email"
                name="email"
                class="form-control"
                placeholder="Email"
                aria-label="Email"
                aria-describedby="basic-addon2"
                onChange={handleOnChange}
              />
            </div>

            <div class="input-group mb-3">
              <input
                type="password"
                name="password"
                class="form-control"
                placeholder="Password"
                aria-label="Password"
                aria-describedby="basic-addon2"
                onChange={handleOnChange}
              />
            </div>
          </form>
          <p className="mb-5 pb-5">You will receive an OTP on this email</p>
          <button className="continueBtn mb-5 pb-5" onClick={handleSubmit}>
            Continue
          </button>
          <Link to="/login">
            <h4 className="blue">Already have an Account? Login here.</h4>
          </Link>
        </div>
      </div>
      <div className="row text-center mt-5 pt-10">
        <p>
          By submitting your contact details, you authorize TradeFlow to contact
          you even if you are registered on DND & conduct online KYC for trading
          & demat account opening as per KRA regulations and PMLA guidelines. To
          learn about the details we collect when you sign up with TradeFlow,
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
