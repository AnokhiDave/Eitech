import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

export default function Services() {
  const navigate = useNavigate();
  const [services, setServices] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/services")
      .then(res => res.json())
      .then(data => setServices(data.slice(0, 6)))
      .catch(err => console.error(err));
  }, []);

  return (
    <>
      <style>{`
        /* ================= SERVICES SECTION ================= */
        .services-section {
          background: url("../Images/service-bg1.png");
          background-size: cover;
          background-position: center;
          padding: 110px 6%;
          text-align: center;
        }

        /* BADGE */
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

        /* MAIN TITLE */
        .services-title {
          font-size: 40px;
          font-weight: 700;
          line-height: 1.3;
          color: #0f0f25;
          margin-bottom: 50px;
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

      {/* ================= SERVICES ================= */}
      <section className="services-section">
        <div className="services-badge">OUR SERVICES</div>

        <h2 className="services-title">
          Expert IT Services Designed <br />
          To Elevate Your Business
        </h2>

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