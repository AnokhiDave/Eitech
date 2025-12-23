import React from "react";
import { FaCloud, FaCogs } from "react-icons/fa";   // ⬅️ Added icons
import Sub from "../components/Sub";
import Solution from "../components/Solutions";
import About from "../components/About";
import Testimonial from "../components/Testimonial";
import Ourteam from "../components/Ourteam";

export default function AboutUs() {
  return (
    <div className="about-page">

      {/* HEADER SECTION */}
      <div className="about-header">
        <h1>About Us</h1>
        <p style={{ color: "white", marginTop: "8px", opacity: 0.9 }}>
            Home › About Us
        </p>


        {/* DECOR ELEMENTS */}
        <img src="src/assets/images/Elements/elements16.png" className="decor-hand" />
        <img src="src/assets/images/Elements/elements1.png" className="decor-globe" />
        <img src="src/assets/images/Elements/elements4.png" className="decor-star" />
        <img src="src/assets/images/Elements/elements5.png" className="decor-light" />
      </div>

      {/* CONTENT SECTION */}
      <>
      <Solution />
      <About />
      </>
      <div className="about-content">
        <div className="left-section">
          <span className="tag">OUR MISSION / VISION</span>
          <h2>Driving Innovation: Our <br/>Mission Vision at Eitech</h2>
          <p>
            At the core of innovation, our cutting-edge IT solutions are <br/> designed to transform
            your business ETech operations.
          </p>

          {/* Feature Card 1 */}
          <div className="feature-card">
            <div className="card-content">
              <div className="icon-circle">
                <FaCloud className="icon-style" />
              </div>
              <div>
                <h4>Network Infrastructure Solutions</h4>
                <p>
                  In today’s fast-paced world, technology is the backbone of success. Our comprehensive IT.
                </p>
              </div>
            </div>
          </div>

          {/* Feature Card 2 */}
          <div className="feature-card">
            <div className="card-content">
              <div className="icon-circle">
                <FaCogs className="icon-style" />
              </div>
              <div>
                <h4>Performance Tailored IT Services</h4>
                <p>
                  Our tailored IT services are crafted to meet your unique business needs, ensuring that.
                </p>
              </div>
            </div>
          </div>

          <button className="btn-learn">See How We Can Help ↗</button>
        </div>

        <div className="right-section">
          <img className="main-img" src="src/assets/images/About/about-img13.png" />
          <div className="side-images">
            <img src="src/assets/images/About/about-img14.png" />
            <img src="src/assets/images/About/about-img15.png" />
          </div>

          {/* DECOR TARGET ICON */}
          <img
            src="src/assets/images/Elements/elements27.png"
            className="decor-target"
            alt="target decoration"
          />
        </div>
      </div>
      <br/>
    <>
      <Ourteam />
      <Testimonial />
      <Sub />
    </>
      {/* CSS */}
      <style>{`
        .about-page {
          font-family: Poppins, sans-serif;
          padding-bottom: 0px;
        }

        .about-header {
          position: relative;
          background-image: url('src/assets/images/404-bg.png');
          background-size: cover;
          background-position: center;
          padding: 205px 60px;
          text-align: center;
          color: white;
          overflow: hidden;
          top: -125px;
          z-index: -1;
          margin-bottom: -150px;
        }
        .about-header h1 { font-size: 36px; font-weight: 600; }
        .about-header p { margin-top: 8px; opacity: 0.9; }

        /* DECOR */
        .decor-hand, .decor-globe, .decor-star, .decor-light {
          position: absolute;
          z-index: 1;
        }
        .decor-hand { top: 35%; right: 0; width: 200px; z-index: 2; }
        .decor-globe { top: 255px; right: 140px; width: 200px; z-index: 2; animation: rotate360 25s linear infinite; }
        .decor-star { top: 64px; right: 0; width: 50%; }
        .decor-light { top: 170px; left: 0; width: 230px; }

        @keyframes rotate360 { 0% { transform: rotate(0deg);} 100% { transform: rotate(360deg);} }

        .about-content {
          display: flex;
          justify-content: space-between;
          padding: 0 60px;
          margin-top: -40px;
          gap: 50px;
        }

        .left-section { width: 50%; }
        .right-section { width: 45%; }

        .tag {
          background: #e6e2ff;
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 700;
          color: #5838e9;
        }
        h2 { margin-top: 15px; font-size: 35px; font-weight: 700; color: #222; }
        p { margin: 15px 0; color: #444; font-size: 18px; line-height: 1.6; }

        .feature-card {
          background: #fff;
          border-radius: 12px;
          padding: 18px;
          margin-top: 14px;
          box-shadow: 0 8px 25px rgba(0,0,0,0.1);
        }
        .card-content {
          display: flex;
          align-items: flex-start;
          gap: 18px;
        }

        .icon-circle {
          width: 90px;
          height: 70px;
          border-radius: 50%;
          background: linear-gradient(135deg, #4e2ce9, #7b5afd);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .icon-style {
          font-size: 28px;
          color: white;
        }

        .btn-learn {
          margin-top: 25px;
          background: #5838e9;
          color: white;
          padding: 12px 22px;
          border-radius: 10px;
          border: none;
          cursor: pointer;
          font-weight: 600;
          transition: 0.3s;
        }
        .btn-learn:hover { transform: translateY(-3px); }

        .main-img { width: 100%; border-radius: 16px; }
        .side-images { margin-top: 18px; display: flex; gap: 20px; }
        .side-images img { width: 48%; border-radius: 14px; }

        /* DECOR TARGET ICON */
        .decor-target {
          position: absolute;
          bottom: -354%;
          right: 12px;
          width: 140px;
          opacity: 0.9;
          z-index: -1;
        }


        @media(max-width:992px){
          .about-content { flex-direction: column; }
          .left-section, .right-section { width: 100%; }
        }
      `}</style>
    </div>
  );
}
