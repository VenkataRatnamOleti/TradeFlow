import React from "react";
import { Link } from "react-router-dom";
import "./Hero.css";
function Hero() {
  return (
    <div className="container p-5 mb-5 hero">
      <div className="row text-center">
        <img src="./images/homeHero.png" alt="Hero Image" className="mb-5" />
        <h1 className="mt-5">Invest in everything</h1>
        <p>
          Online platform to invest in stocks, IPOs, derivatives, mutual funds,
          ETFs, bonds, and more.
        </p>

        <Link to="/signup" aria-current="page">
          <button className="p-3 btn btn-solid theme-primary mt-5">
            Sign up for free
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Hero;
