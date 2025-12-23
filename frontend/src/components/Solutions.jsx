
import React, { useEffect, useState } from "react";

export default function SolutionSection() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/solutions")
      .then(res => res.json())
      .then(setData)
      .catch(err => console.log(err));
  }, []);

  if (!data) return <div>Loading...</div>;

  return (
    <>
      {/* Your existing CSS stays the same */}
      <style>{`
        /* SECTION WRAPPER */
        .solution-section {
          padding: 120px 6%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 300px;
          position: relative;
          overflow: hidden;
        }

        /* LEFT SIDE CONTENT */
        .solution-left {
          flex: 1;
        }

        /* BADGE */
        .solution-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #efeaff;
          padding: 10px 20px;
          border-radius: 12px;
          font-size: 14px;
          font-weight: 600;
          color: #6d40e8;
          margin-bottom: 20px;
        }

        /* TITLE */
        .solution-title {
          font-size: 44px;
          font-weight: 800;
          color: #0f0f25;
          line-height: 1.25;
          margin-bottom: 20px;
        }

        /* TEXT */
        .solution-text {
          font-size: 16px;
          color: #555;
          margin-bottom: 40px;
          line-height: 1.6;
        }

        /* PROGRESS CONTAINER */
        .progress-box {
          background: #f4f3ff;
          padding: 30px;
          border-radius: 12px;
          margin-bottom: 35px;
        }

        .progress-item {
          margin-bottom: 22px;
        }

        .progress-item:last-child {
          margin-bottom: 0;
        }

        .progress-top {
          display: flex;
          justify-content: space-between;
          font-size: 15px;
          margin-bottom: 8px;
          font-weight: 600;
        }

        .progress-line {
          width: 100%;
          height: 8px;
          background: #d7d2ff;
          border-radius: 50px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #663dff, #4eacf8);
          border-radius: 50px;
        }

        /* BUTTON */
        .solution-btn {
          background: linear-gradient(135deg, #663dff, #4eacf8);
          color: #fff;
          padding: 16px 30px;
          border-radius: 10px;
          font-size: 16px;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          border: none;
          transition: 0.3s;
        }

        .solution-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0px 12px 22px rgba(0,0,0,0.12);
        }

        /* RIGHT SIDE IMAGES */
        .solution-right {
          flex: 1;
          position: relative;
          height: 460px;
        }

        /* MAIN IMAGE 1 */
        .img-main-large {
          position: absolute;
          top: -70px;
          right: 0;
          width: 100%;
          height: auto;
        }

        /* MAIN IMAGE 2 */
        .img-main-small {
          position: absolute;
          bottom: -5px;
          left: -140px;
          width: 75%;
          height: auto;
        }

        /* DECORATIVE ELEMENTS */
        .img-element-circle {
          position: absolute;
          top: -125px;
          Left: -55px;
          width: 155px;
        }

        .img-element-star {
          position: absolute;
          right: -120px;
          width: 275%;
          top: -200px;
}
        }

        /* RESPONSIVE */
        @media (max-width: 992px) {
          .solution-section {
            flex-direction: column;
            text-align: center;
          }

          .solution-right {
            width: 100%;
            height: 420px;
          }

          .img-main-large {
            left: 50%;
            transform: translateX(-50%);
          }

          .img-main-small {
            left: 50%;
            transform: translateX(-50%);
          }

          .img-element-circle,
          .img-element-star {
            display: none;
          }
        }

        @media (max-width: 600px) {
          .solution-title {
            font-size: 34px;
          }

          .solution-right {
            height: 360px;
          }

          .img-main-large {
            width: 260px;
          }

          .img-main-small {
            width: 220px;
          }
        }

      `}</style>

      <section className="solution-section">
        {/* LEFT SIDE */}
        <div className="solution-left">
          <div className="solution-badge">
            <span>💠</span> BEST IT SOLUTION
          </div>

          <h2 className="solution-title">{data.title}</h2>

          <p className="solution-text">{data.description}</p>

          {/* PROGRESS BOX */}
          <div className="progress-box">
            {data.stats.map((stat, index) => (
              <div className="progress-item" key={index}>
                <div className="progress-top">
                  <span>{stat.label}</span>
                  <span>{stat.percentage}%</span>
                </div>
                <div className="progress-line">
                  <div
                    className="progress-fill"
                    style={{ width: `${stat.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <button className="solution-btn">
            Discover Our Solutions →
          </button>
        </div>

        {/* RIGHT SIDE IMAGES */}
        <div className="solution-right">

          {/* Decorative Elements */}
          <img src="src/assets/Images/Elements/elements10.png" className="img-element-circle" />
          <img src="src/assets/Images/Elements/elements11.png" className="img-element-star" />

          {/* Main Images */}
          <img src={`http://localhost:5000/uploads/${data.images.mainLarge}`} className="img-main-large" />
          <img src={`http://localhost:5000/uploads/${data.images.mainSmall}`} className="img-main-small" />


        </div>
        
      </section>
    </>
  );
}
