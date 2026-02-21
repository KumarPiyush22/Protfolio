import React from "react";
import "./style.css"
const ExperienceComponent = () => {
  return (
    <div>
      <section className="exp-bg">
        <div className="container">
          <h2 className="mb-4">Experience</h2>
          <div className="row">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div className="exp-sec">
                <h3>G.I.E.T University,GNPR</h3>
                <p>
                  {" "}
                </p>
              </div>
              <div className="year">
                <p>2023-27</p>
              </div>
            </div>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div className="exp-sec">
                <h3>VHSS,SBP</h3>
                <p>
                  {" "}
                </p>
              </div>
              <div className="year">
                <p>2021-23</p>
              </div>
            </div>
            <div className="d-flex justify-content-between align-items-center">
              <div className="exp-sec">
                <h3>Sri Aurobindo School,JSG</h3>
                <p>
                  {" "}
                </p>
              </div>
              <div className="year">
                <p>2010-21</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ExperienceComponent;
