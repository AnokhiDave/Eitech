import React, { useState } from "react";
import axios from "axios";

export default function SubscriptionSection() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const bgImg = "/images/Sub/hero-bg2.png";
  const shapeImg = "/images/Elements/elements7.png";
  const girlImg = "/images/Sub/cta-img1.png";

  const handleSubscribe = async () => {
    if (!email) return setMessage("Please enter an email");

    try {
      const res = await axios.post("http://localhost:5000/api/subscribe", {
        email,
      });
      setMessage(res.data.message);
      setEmail("");
    } catch (err) {
      setMessage(err.response?.data?.message || "Server Error");
    }
  };

  return (
    <div className="subscribe-section">

           {/* ---------------------------------------------------------
                    ALL CSS HERE
      ---------------------------------------------------------- */}
      <style>{`
        .subscribe-section {
          position: relative;
          width: 100%;
          padding: 0px 8%;
          background-image: url('${bgImg}');
          background-size: cover;
          background-position: center;
          display: flex;
          align-items: center;
          justify-content: space-between;
          color: #fff;
          overflow: hidden;
        }

        /* LEFT AREA */
        .sub-left {
          width: 50%;
          z-index: 5;
        }

        .sub-title {
          font-size: 45px;
          font-weight: 700;
          line-height: 1.2;
          margin-bottom: 20px;
        }

        .sub-desc {
          font-size: 20px;
          line-height: 1.5;
          opacity: 0.8;
          margin-bottom: 40px;
        }

        /* EMAIL INPUT BOX */
        .sub-input-wrap {
          background: #fff;
          padding: 10px;
          border-radius: 12px;
          width: 550px;
          display: flex;
          align-items: center;
        }

        .sub-input {
          width: 100%;
          padding: 12px 20px;
          border: none;
          font-size: 18px;
          border-radius: 10px;
          outline: none;
        }

        .sub-btn {
          background: linear-gradient(90deg, #6236ff, #7f5bff);
          border: none;
          padding: 12px 25px;
          border-radius: 10px;
          color: #fff;
          font-size: 18px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        /* RIGHT AREA */
        .sub-right {
          position: relative;
          width: 45%;
          height: 500px;
        }

        .shape-img {
          position: absolute;
          right: 0;
          top: 20%;
          width: 390px;
          opacity: 0.5;
          z-index: 1;
          animation: rotate360 23s linear infinite;
        }

        .girl-img {
          position: absolute;
          right: 40px;
          bottom: 0;
          width: 380px;
          z-index: 3;
        }

        /* SERVICE TAGS */
        .service-tag {
          position: absolute;
          right: 300px;
          background: #fff;
          color: #000;
          padding: 9px;
          border-radius: 8px;
          font-size: 12px;
          display: flex;
          align-items: center;
          gap: 5px;
          z-index: 5;
          box-shadow: 0 5px 20px rgba(0,0,0,0.15);
          animation: floatY 2.5s ease-in-out infinite;
        }

        .tag1 { top: 120px; }
        .tag2 { top: 180px; right: 340px; }
        .tag3 { top: 240px; }

        .service-tag i {
          color: #6a4bff;
          font-size: 20px;
        }

        /* RESPONSIVE */
        @media (max-width: 992px) {
          .subscribe-section {
            flex-direction: column;
            text-align: center;
            padding: 80px 5%;
          }
          .sub-left { width: 100%; }
          .sub-right { width: 100%; height: 350px; margin-top: 40px; }
          .sub-input-wrap { width: 100%; }
          .service-tag { right: 50%; transform: translateX(50%); }
        }

      `}</style>

      {/* LEFT CONTENT */}
      <div className="sub-left">
        <h1 className="sub-title">
          Transform Your IT Today- <br /> Speak with Our Experts!
        </h1>
        <p className="sub-desc" style={{ color: "white" }}>
          Ready to take your business to the next level with cutting-edge IT
          solutions? Our team is here to help you transform.
        </p>

        <div className="sub-input-wrap">
          <input
            type="email"
            className="sub-input"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button className="sub-btn" onClick={handleSubscribe}>
            Subscribe <i className="fa-solid fa-arrow-right"></i>
          </button>
        </div>

        {message && <p className="sub-message">{message}</p>}
      </div>

      {/* RIGHT IMAGES */}
      <div className="sub-right">
        <img src={shapeImg} className="shape-img" alt="" />
        <img src={girlImg} className="girl-img" alt="" />

        <div className="service-tag tag1">
          <i className="fa-solid fa-circle-check"></i>
          IT Solution Services
        </div>
        <div className="service-tag tag2">
          <i className="fa-solid fa-circle-check"></i>
          Cyber Security Services
        </div>
        <div className="service-tag tag3">
          <i className="fa-solid fa-circle-check"></i>
          Software Development
        </div>
      </div>
    </div>
  );
}
