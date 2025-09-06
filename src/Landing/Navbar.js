import React from "react";
import "./css/Navbar.css";
import { Link } from "react-router-dom";
function Navbar() {
  return (
    <div className="">
      <nav class="navbar navbar-expand-lg border-bottom">
        <div class="container">
          <Link class="navbar-brand" to={"/#"}>
          <img src="images/logo.svg" style={{width: "25%"}}></img>
          </Link>
          <button
            class="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navbarSupportedContent">
           
            <form class="d-flex" role="search">
            <ul class="navbar-nav me-auto mb-2 mb-lg-0">
              <li class="nav-item " >
                <Link class="nav-link active" style={{color : "red"}} aria-current="page" to={"https://kite-omega-ten.vercel.app/"}>
                  Start trading now !
                </Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link active" to={"/about"}>
                  About
                </Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link active" aria-disabled="true" to={"/product"}>
                Product
                </Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link active" aria-disabled="true" to={"/pricing"}>
                Pricing
                </Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link active" aria-disabled="true" to={"/support"}>
                Support 
                </Link>
              </li>
            </ul>
            </form>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
