import { useState } from "react";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import axios from "axios";

function Login() {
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
    <div className="container">
      <div
        className="col ps-10 pe-10 me-5 ms-5 "
        style={{ marginRight: "25rem", marginLeft: "25rem" }}
      >
        <h1 className="fs-1 mb-5 pb-5" style={{ color: "black" }}>
          Login
        </h1>
        <form data-bs-theme="light" style={{ verticalAlign: "middle" }}>
          <div class="input-group mb-5">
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

          <div class="input-group mb-5">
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
          <button
            className="continueBtn mb-5 pb-5"
            onClick={handleSubmit}
            style={{ color: "white" }}
          >
            Continue
          </button>
        </form>
        <Link to="/signup">
          <h4 className="blue">Don't have Account? Signup here.</h4>
        </Link>
      </div>
    </div>
  );
}

export default Login;
