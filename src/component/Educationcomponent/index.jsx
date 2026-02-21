import React from "react";
import "./style.css"
const EducationComponent = () => {
  return (
    <div>
      <section className="edu-bg">
        <div className="container">
          <h2 className="mb-4">Education</h2>
          <div className="row">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div className="edu-sec">
                <h3>G.I.E.T University,GNPR</h3>
                <p>
                  Pursuing B.Tech in CSE{" "}
                </p>
              </div>
              <div className="year">
                <p>2023-2027</p>
              </div>
            </div>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div className="edu-sec">
                <h3>VHSS,SBP</h3>
                <p>
                  Renouned into Science world{" "}
                </p>
              </div>
              <div className="year">
                <p>2021-2023</p>
              </div>
            </div>
            <div className="d-flex justify-content-between align-items-center">
              <div className="edu-sec">
                <h3>Sri Aurobindo School,JSG</h3>
                <p>
                  {" "}
                </p>
              </div>
              <div className="year">
                <p>2010-2021</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EducationComponent;
