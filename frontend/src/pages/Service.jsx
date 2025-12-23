import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

export default function Services() {
  const navigate = useNavigate();
  const [services, setServices] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/services")
      .then(res => res.json())
      .then(data => setServices(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <>
          <style>{`
        /* ================= HEADER ================= */
        .services-header {
          background-image: url("src/assets/images/404-bg.png");
          background-size: cover;
          background-position: center;
          padding: 205px 60px;
          text-align: center;
          color: #fff;
          position: relative;
          top: -160px;
          z-index: -1;
        }

        .services-header h1 {
          font-size: 46px;
          font-weight: 700;
        }

        .services-header p {
          font-size: 18px;
          margin-top: 8px;
        }

        /* ================= SERVICES SECTION ================= */
        .services-section {
          background: url("src/assets/Images/About/service-bg1.jpg");
          background-size: cover;
          background-position: center;
          padding: 110px 6%;
          text-align: center;
        }

        .services-badge {
          display: inline-block;
          background: #efeaff;
          color: #6d40e8;
          padding: 8px 18px;
          font-size: 20px;
          border-radius: 10px;
          font-weight: 600;
          margin-bottom: 18px;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
          margin-top: -190px;
        }

        .service-card {
          background: #fff;
          padding: 35px;
          border-radius: 18px;
          text-align: left;
          box-shadow: 0px 5px 15px rgba(0,0,0,0.06);
          transition: 0.4s ease;
          cursor: pointer;
          
        }

        .service-card:hover {
          background: linear-gradient(135deg, #663DFF, #4EADF8);
          transform: translateY(-10px);
          box-shadow: 0px 18px 30px rgba(0,0,0,0.25);
        }

        .service-icon {
          width: 60px;
          height: 60px;
          background: #6d40e8;
          border-radius: 12px;
          display: flex;
          justify-content: center;
          align-items: center;
          color: #fff;
          font-size: 26px;
          margin-bottom: 18px;
        }

        .service-card:hover .service-icon {
          background: rgba(255,255,255,0.25);
          transform: scale(1.1);
        }

        .service-title {
          font-size: 20px;
          font-weight: 700;
          margin-bottom: 10px;
          color: #111;
        }

        .service-card:hover .service-title {
          color: #fff;
        }

        .service-text {
          color: #666;
          font-size: 15px;
          line-height: 1.6;
          margin-bottom: 30px;
        }

        .service-card:hover .service-text {
          color: #e7e7e7;
        }

        .service-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .service-number {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #6d40e8;
          font-size: 14px;
          font-weight: 600;
        }

        .service-card:hover .service-number {
          color: white;
        }

        .number-line {
          height: 2px;
          width: 40px;
          background: #6d40e8;
        }

        .service-card:hover .number-line {
          background: white;
        }

        .arrow-btn {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          border: none;
          background: #6d40e8;
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .service-card:hover .arrow-btn {
          background: #fff;
          color: #6d40e8;
        }

         /* DECOR  */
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
         }

         @keyframes rotate360 {
           0% { transform: rotate(0deg); }
           100% { transform: rotate(360deg); }
        }

        @media (max-width: 992px) {
          .services-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .services-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
      {/* ================= HEADER ================= */}
      <div className="services-header">
        <h1>Our Services</h1>
        <p>Home › Services</p>
      </div>
                  {/* Decorative images (same idea as FAQ page) */}
       <img src="src/assets/images/Elements/elements16.png" className="decor-hand" />
       <img src="src/assets/images/Elements/elements1.png" className="decor-globe" />
       <img src="src/assets/images/Elements/elements4.png" className="decor-star" />
       <img src="src/assets/images/Elements/elements5.png" className="decor-light" />

      {/* ================= SERVICES ================= */}
      <section className="services-section">
        <div className="services-grid">
          {services.map((item, index) => (
            <div
              key={index}
              className="service-card"
              onClick={() => navigate(`/cyber/${item.slug}`)}
            >
              <div className="service-icon">{item.icon}</div>

              <h3 className="service-title">{item.title}</h3>

              <p className="service-text">{item.shortDescription}</p>

              <div className="service-footer">
                <div className="service-number">
                  <span className="number-line"></span>
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="arrow-btn">
                  <FaArrowRight />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}


