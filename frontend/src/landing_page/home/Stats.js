import React from "react";
import "./Stats.css";

function Stats() {
  return (
    <div className="container mt-5 mb-5 p-3 stats">
      <div className="row mt-5 ">
        <div className="col p-13">
          <h1 className="fs-2 mb-5">Trust with confidence</h1>
          <div className="mt-5">
            <h3 className="fs-4">Customer-first always</h3>
            <p className="text-secondary">
              That's why 1.8+ crore customers trust TradeFlow with ~ ₹9 lakh
              crores of equity investments, making us India’s largest broker;
              contributing to 15% of daily retail exchange volumes in India.
            </p>
          </div>
          <div className="mt-3">
            <h3 className="fs-4">No spam or gimmicks</h3>
            <p className="text-secondary">
              No gimmicks, spam, "gamification", or annoying push notifications.
              High quality apps that you use at your pace, the way you like. Our
              philosophies.
            </p>
          </div>
          <div className="mt-3">
            <h3 className="fs-4">The TradeFlow universe</h3>
            <p className="text-secondary">
              Not just an app, but a whole ecosystem. Our investments in 30+
              fintech startups offer you tailored services specific to your
              needs.
            </p>
          </div>
          <div className="mt-3">
            <h3 className="fs-4">Do better with money</h3>
            <p className="text-primary">
              With initiatives like Nudge and Kill Switch, we don't just
              facilitate transactions, but actively help you do better with your
              money.
            </p>
          </div>
        </div>
        <div className="col p-5">
          <img src="images/ecosystem.png" />
          <div className="text-center">
            <a href="" className="mx-5">
              Explore our products{" "}
              <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
            <a href="">
              Try Kite demo{" "}
              <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Stats;
