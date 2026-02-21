import React from "react";
import "./style.css";
import piyushImg from "../../Assets/23CSE173.jpg";
const AboutComponent = () => {
  return (
    <div>
      <section className="about-sec">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-4">
              <div className="about-pic">
                <img src={piyushImg} alt="Pratyush" className="img-fluid" />
              </div>
            </div>
            <div className="col-md-8">
              <div className="about-title">
                <h2>About Me</h2>
                <p>
                  Hii all, My name is{" "}
                  <span style={{ color: "#D40004", fontWeight: "700" }}>
                    Piyush Kumar Naik
                  </span>
                  , and I am from Jharsuguda, Odisha. A passionate and driven
                  individual with a strong interest in technology, design, and
                  innovation. I'm currently pursuing my academic journey with a
                  focus on real-world problem solving and creative thinking. I
                  enjoy building practical projects—from designing interactive
                  websites to developing user-friendly systems. I constantly explore new tools, learn by
                  doing, and strive to improve with each step.{" "}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutComponent;
