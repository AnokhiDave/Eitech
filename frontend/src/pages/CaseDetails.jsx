import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Sub from "../components/Sub";

export default function CaseDetails() {
  const { id } = useParams();
  const [caseData, setCaseData] = useState(null);

  useEffect(() => {
    const fetchCase = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/cases/${id}`);
        setCaseData(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchCase();
  }, [id]);

  if (!caseData) return <p>Loading...</p>;
  console.log("Current caseData state:", caseData);

  return (
    <>
      <div className="casedetail-page">
        {/* HEADER */}
        <div className="casedetail-header">
          <h1>{caseData.title}</h1>
          <p>Home › Case Study › {caseData.title}</p>

          {/* Decorative images */}
          <img src="../images/Elements/elements16.png" className="decor-hand" alt="Decor Hand" />
          <img src="../images/Elements/elements1.png" className="decor-globe" alt="Decor Globe" />
          <img src="../images/Elements/elements4.png" className="decor-star" alt="Decor Star" />
          <img src="../images/Elements/elements5.png" className="decor-light" alt="Decor Light" />
        </div>

        <div className="case-study-container">
          {/* Main Image */}
          <div className="case-study-header">
            <img src={`http://localhost:5000${caseData.img}`} alt={caseData.title} />
          </div>

          <h1 className="case-study-title">{caseData.title}</h1>

          {/* Dynamic description */}
          {caseData.description.map((para, index) => (
            <p className="case-study-text" key={index}>{para}</p>
          ))}

          <h1 className="case-study-title">{caseData.subtitle}</h1>

          {/* Dynamic description */}
          {caseData.subtitleDescription.map((para, index) => (
            <p className="case-study-text" key={index}>{para}</p>
          ))}

          {/* Dynamic benefits */}
          <div className="benefits-list">
            {caseData.benefits.map((benefit, index) => (
              <div className="benefit-item" key={index}>{benefit}</div>
            ))}
          </div>

          <h1 className="case-study-title">{caseData.finalSubtitle}</h1>

          {/* Dynamic description */}
          {caseData.finalDescription.map((para, index) => (
            <p className="case-study-text" key={index}>{para}</p>
          ))}

          {/* Dynamic progress bars */}
          <div className="progress-section">
            {caseData.progress.map((prog, index) => (
              <div className="progress-item" key={index}>
                <div className="progress-label">
                  <span>{prog.name}</span>
                  <span>{prog.value}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${prog.value}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Sub />
      {/* STYLE SECTION */}
      <style>{`
        .casedetail-page {
          font-family: Poppins, sans-serif;
          padding-bottom: 50px;
        }

        .casedetail-header {
          position: relative;
          background-image: url('../images/Hero/hero-bg1.png');
          background-size: cover;
          background-position: center;
          padding: 205px 60px;
          text-align: center;
          color: white;
          overflow: hidden;
          top: -160px;
          z-index: -1;
          overflow-x: hidden; /* PREVENT SIDE SCROLL */
        }

        .casedetail-header h1 {
          font-size: 36px;
          font-weight: 600;
        }

        .casedetail-header p {
          margin-top: 8px;
          opacity: 0.9;
        }

        .decor-hand { position: absolute; top: 25%; right: 0px; width: 200px; z-index: 1; }
        .decor-globe { position: absolute; top: 255px; right: 140px; width: 225px; z-index: 1; animation: rotate360 25s linear infinite; }
        .decor-star { position: absolute; top: 5px; right: 0px; width: 51%; }
        .decor-light { position: absolute; top: 140px; width: 230px; left: 0; }

        .case-study-container {
          font-family: Arial, sans-serif;
          padding: 40px 20px;
          max-width: 900px;
          margin: 0 auto;
          color: #1a1a1a;
        }

        .case-study-header img {
          width: 100%;
          height: auto;
          border-radius: 10px;
          margin-bottom: 20px;
        }

        .case-study-title {
          color: #050734;
          font-size: 32px;
          font-weight: bold;
          margin-bottom: 15px;
        }

        .case-study-text {
          font-size: 18px;
          line-height: 1.6;
          margin-bottom: 25px;
        }

        .benefits-list {
          font-size: 18px;
          color: #050734;
          display: flex;
          flex-wrap: wrap;
          gap: 21px;
          margin-bottom: 35px;
        }

        .benefit-item {
          background-color: #f0f4ff;
          color: #1a1a1a;
          padding: 12px 20px;
          border-radius: 8px;
          font-weight: 500;
          flex: 1 1 200px;
          text-align: center;
        }

        .progress-section {
          padding: 30px;
          background: #f2f4ff;
          border-radius: 10px;
        }

        .progress-item {
          margin-bottom: 20px;
        }

        .progress-label {
          display: flex;
          justify-content: space-between;
          margin-bottom: 5px;
          font-weight: 500;
        }

        .progress-bar {
          height: 12px;
          border-radius: 6px;
          background-color: #e0e0e0;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background-color: #4f46e5;
          text-align: right;
          padding-right: 5px;
          color: white;
          font-size: 12px;
          border-radius: 6px 0 0 6px;
        }

        @keyframes rotate360 {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @media (max-width: 600px) {
          .benefits-list {
            flex-direction: column;
          }
          .casedetail-header {
            padding: 120px 20px;
          }
          .casedetail-header h1 {
            font-size: 28px;
          }
        }
      `}</style>
    </>
  );
}