import React from "react";
import "./style.css";
import piyushImg from "../../Assets/23CSE173.jpg";
const HomeComponent = () => {
  return (
    <div>
      <section className="hero-bg d-flex align-items-center">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <div className="hero-title">
                <h1>
                  Hi There <br /> I’m{" "}
                  <span style={{ color: "#75F94C" }}>Piyush Kumar</span> Naik
                </h1>
                <p>
                  I’m into{" "}
                  <span style={{ color: "#FFC300" }}>
                    Software Developement!!
                  </span>
                </p>
                <button>
                  Contact Me <i class="bi bi-telephone-fill"></i>
                </button>
              </div>
            </div>
            <div className="col-md-6">
              <div className="heroImage text-center">
                <img src={piyushImg} alt="piyush" className="img-fluid" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomeComponent;