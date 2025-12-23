

import React, { useEffect, useState } from "react";

export default function About() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/about")
      .then(res => res.json())
      .then(setData)
      .catch(err => console.log(err));
  }, []);

  if (!data) return <div>Loading...</div>;

  return (
    <>
      {/* Your CSS stays EXACTLY same */}
            <style>{`
        .about-wrapper {
          display: flex;
          padding: 0px 6% 100px;
          align-items: center;
          justify-content: space-between;
          gap: 120px;
          position: relative;
        }

        /* LEFT SIDE */
        .about-left {
          width: 50%;
          height: 480px;
          position: relative;
        }

        /* Main About Images Positioned Manually */
        .img-1 {
          position: absolute;
          top: 0;
          left: 0;
          width: 50%;
        }

        .img-2 {
          position: absolute;
          top: -60px;
          right: -20px;
          width: 50%;
        }

        .img-3 {
          position: absolute;
          bottom: 20px;
          left: 285px;
          width: 50%;
        }

        /* Experience Card */
        .experience-card {
          position: absolute;
          left: 165px;
          bottom: 235px;
          background: #fff;
          padding: 20px 30px;
          border-radius: 10px;
          box-shadow: 0px 5px 20px rgba(0,0,0,0.1);
          display: flex;
          gap: 10px;
          align-items: center;
          z-index: 10;
          animation: floatY 2.5s ease-in-out infinite;
        }
        
        @keyframes floatY {
          0% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-12px);
          }
          100% {
            transform: translateY(0px);
          }
        }

        .exp-icon {
          background: #6c3ce7;
          color: #fff;
          padding: 8px;
          border-radius: 50%;
          font-size: 12px;
        }

        /* Decorative Elements */
        .element-1 {
          position: absolute;
          left: 0px;
          top: -270px;
          width: 55%;
          z-index: -1;
        }

        .element-2 {
          position: absolute;
          top: -30px;
          left: 0px;
          width: 160px;
        }

        /* RIGHT SIDE */
        .about-right {
          width: 50%;
        }

        .about-badge {
          display: inline-flex;
          align-items: center;
          background: #efeaff;
          padding: 10px 18px;
          border-radius: 30px;
          font-size: 14px;
          font-weight: 600;
          color: #6d40e8;
          margin-bottom: 16px;
        }

        .about-title {
          font-size: 42px;
          font-weight: 700;
          line-height: 1.3;
          margin-bottom: 20px;
        }

        .about-text {
          color: #666;
          margin-bottom: 28px;
          font-size: 16px;
          line-height: 1.7;
        }

        /* Stats */
        .stats-row {
          display: flex;
          flex-direction: row;
          gap: 25px;
          margin-bottom: 35px;
        }

        /* Each stat item (circle + text side-by-side) */
        .stat-item {
          display: flex;
          align-items: center;
          gap: 18px;
        }

        .stat-circle {
          width: 110px;
          height: 90px;
          border-radius: 50%;
          border: 4px solid #6a43e3;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 26px;
          font-weight: 700;
          color: #6a43e3;
        }

        .stat-label {
          margin-top: 6px;
          font-size: 16px;
          font-weight: 600;
          color: #333;
          text-align: Left;
        }

        /* Quote */
        .quote-box {
          background: #eef0ff;
          border-left: 6px solid #6d40e8;
          padding: 20px 25px;
          border-radius: 12px;
          color: #333;
          font-size: 15px;
          margin-bottom: 35px;
        }

        /* Button */
        .about-btn {
          background: #6d40e8;
          color: #fff;
          padding: 14px 30px;
          border-radius: 40px;
          font-size: 16px;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          border: none;
          cursor: pointer;
        }

        /* Responsive */
        @media (max-width: 900px) {
          .about-wrapper {
            flex-direction: column;
            text-align: center;
          }
          .about-left, .about-right {
            width: 100%;
            height: auto;
          }

          .img-1, .img-2, .img-3 {
            position: static;
            width: 100%;
            margin-bottom: 20px;
          }

          .experience-card {
            position: static;
            margin-top: 20px;
          }
        }
      `}</style>


      <section className="about-wrapper">

        {/* Elements (these remain static – unless you want dynamic?) */}
        <img src="src/assets/Images/Elements/elements9.png" className="element-1" />
        <img src="src/assets/Images/Elements/elements10.png" className="element-2" />

        {/* LEFT SIDE WITH BACKEND IMAGES */}
        <div className="about-left">
         <img src={`http://localhost:5000/uploads/${data.image1}`} className="img-1" />
        <img src={`http://localhost:5000/uploads/${data.image2}`} className="img-2" />
        <img src={`http://localhost:5000/uploads/${data.image3}`} className="img-3" />

          <div className="experience-card">
            <div className="exp-icon">✔</div>
            <div>
              <strong>{data.experienceYears}</strong>
              <br />
              <strong>{data.experienceText}</strong>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="about-right">
          <div className="about-badge">{data.badge}</div>

          <h2 className="about-title">{data.title}</h2>

          <p className="about-text">{data.description}</p>

          {/* ✔ DYNAMIC STATS */}
          <div className="stats-row">
            {data.stats?.map((stat, index) => (
              <div className="stat-item" key={index}>
                <div className="stat-circle">{stat.percentage}%</div>
                <div className="stat-label">
                  {stat.label.split("\n").map((line, i) => (
                    <span key={i}>{line}<br/></span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="quote-box">{data.quote}</div>

          <button className="about-btn">See How We Can Help →</button>
        </div>
      </section>
    </>
  );
}
