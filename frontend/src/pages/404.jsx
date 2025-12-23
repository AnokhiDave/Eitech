import React, { useEffect, useState } from "react";
import Sub from "../components/Sub";

export default function Error404() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/error-page")
      .then(res => res.json())
      .then(result => setData(result));
  }, []);

  if (!data) return <p style={{ textAlign: "center" }}>Loading...</p>;

  return (
    <div className="error-page">

      {/* HEADER */}
      <div
        className="error-header"
        style={{ backgroundImage: `url(${data.images.bg})` }}
      >
        <h1>{data.title}</h1>
        <p>{data.breadcrumb}</p>

        <img src={data.images.decorHand} className="decor-hand" />
        <img src={data.images.decorGlobe} className="decor-globe" />
        <img src={data.images.decorStar} className="decor-star" />
        <img src={data.images.decorLight} className="decor-light" />
      </div>

      {/* CONTENT */}
      <div className="error-content">
        <img src={data.images.main} className="err-img" />

        <h2 className="err-title">{data.heading}</h2>

        <p className="err-text">{data.description}</p>

        <button className="err-btn">{data.buttonText}</button>
      </div>
<br/>
<br/>
      <Sub />
            {/* STYLE SECTION */}
      <style>{`
        .error-page {
          font-family: Poppins, sans-serif;
          padding-bottom: 0px;
        }

        /* HEADER */
        .error-header {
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
          overflow-x: hidden; /* PREVENT SIDE SCROLL */
        }

        /* Header Text */
        .error-header h1 {
          font-size: 36px;
          font-weight: 600;
        }

        .error-header p {
          margin-top: 8px;
          opacity: 0.9;
        }

       
        .decor-hand {
            position: absolute;
            top: 35%;
            right: 0px;
            width: 200px;
            z-index: 1;
        }
        .decor-globe {
          position: absolute;
          top: 255px;
          right: 140px;
          width: 200px;
          z-index: 1;
          animation: rotate360 25s linear infinite;
      }

              @keyframes rotate360 {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
        .decor-star {
          position: absolute;
          top: 64px;
          right: -0px;
          width: 51%;
        }
        .decor-light {
            position: absolute;
            top: 170px;
            width: 230px;
            left: 0;
        }
        /* CONTENT */
        .error-content {
          margin-top: -100px; /* pull content upward to match your screenshot */
        }

        .err-img {
          width: 600px;
          max-width: 90%;
          margin-left: 30%;
        }

        .err-title {
          font-size: 45px;
          font-weight: 600;
          margin-top: 25px;
          margin-left: 35%;
        }

        .err-text {
          width: 45%;
          margin: 15px auto;
          color: #555;
          line-height: 1.6;
          font-size: 20px;
          margin-left: 30%;
          text-align: center;
        }

        .err-btn {
          background: #4b32d1;
          color: white;
          padding: 12px 30px;
          border-radius: 8px;
          border: none;
          cursor: pointer;
          margin-top: 20px;
          font-weight: 500;
          margin-left: 45%;
        }

        @media (max-width: 850px) {
          .err-text {
            width: 90%;
          }
        }
      `}</style>
    </div>
  );
}
