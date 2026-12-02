import React from "react";
import "./NavBar.css";
function NavBar() {
  return (
    <nav
      class="navbar md:navbar-expand bg-1 border-bottom fixed-top p-5"
      data-bs-theme="light"
      style={{
        backgroundColor: "#FFF",
        height: "70px",
        margin: "0 auto",
        paddingLeft: "15rem",
      }}
    >
      <div class="container">
        <a class="navbar-brand" href="#">
          <img src="images/logo.svg" style={{ width: "25%" }} />
        </a>
        <button
          class="btn-icon navbar-toggler"
          type="button"
          data-bs-toggle="drawer"
          data-bs-target="#navbarDrawer"
          aria-controls="navbarDrawer"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon" aria-hidden="true"></span>
        </button>
        <dialog
          class="drawer drawer-end"
          id="navbarDrawer"
          aria-labelledby="navbarDrawerLabel"
        >
          <form class="hstack gap-2" role="search">
            <div class="drawer-body mb-2 md:mb-0">
              <ul class="nav navbar-nav me-auto">
                <li class="nav-item">
                  <a class="nav-link active" aria-current="page" href="#">
                    Signup
                  </a>
                </li>
                <li class="nav-item">
                  <a class="nav-link active" href="#">
                    About
                  </a>
                </li>
                <li class="nav-item">
                  <a class="nav-link active" href="#">
                    Products
                  </a>
                </li>
                <li class="nav-item">
                  <a class="nav-link active" href="#">
                    Pricing
                  </a>
                </li>
                <li class="nav-item">
                  <a class="nav-link active" href="#">
                    Support
                  </a>
                </li>
                <li class="nav-item">
                  <a class="nav-link active" href="#">
                    <i class="fa fa-bars" aria-hidden="true"></i>
                  </a>
                </li>
              </ul>
            </div>
          </form>
        </dialog>
      </div>
    </nav>
  );
}

export default NavBar;
