import React, { useState, useEffect } from "react";
import mainImage from "../assets/Images/Testimonial/testimonial-img1.png";

export default function Testimonial() {
  const [testimonials, setTestimonials] = useState([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    fetch("http://localhost:5000/api/testimonials")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setTestimonials(data.testimonials);
        }
      })
      .catch((err) => console.log(err));
  }, []);

  const t = testimonials[active] || {};

  return (
    <div className="testimonial-section">

            {/* ---------------------------------------------------------
                     ALL CSS HERE (INSIDE ONE STYLE TAG)
      ---------------------------------------------------------- */}
      <style>{`
        .testimonial-section {
            position: relative;
            padding: 120px 5%;
            font-family: "Poppins", sans-serif;
            text-align: center;
        }

        .testimonial-top-badge {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 8px 18px;
            background: #f0edff;
            border-radius: 40px;
            color: #6b46ff;
            font-weight: 600;
            font-size: 14px;
            margin: 0 auto;
        }

        .testimonial-title {
            font-size: 48px;
            font-weight: 700;
            margin: 25px auto 60px;
            max-width: 700px;
            text-align: center;
        }

        .testimonial-wrapper {
          display: flex;
          align-items: center;
          gap: 50px;
          position: relative;
        }

        .testimonial-left img {
          width: 530px; 
          height: 380px;
          object-fit: cover;
          border-radius: 20px;
        }

        .testimonial-card1 {
          width: 100%;
          max-width: 650px;
          background: linear-gradient(90deg, #5c2bd9, #7b48e4);
          padding: 40px;
          border-radius: 20px;
          color: #fff;
          position: relative;
          z-index: 2;
          text-align: left;
        }

        .testimonial-stars {
          margin-bottom: 15px;
          font-size: 20px;
          color: yellow;
        }

        .testimonial-quote {
          font-size: 18px;
          line-height: 1.6;
          margin-bottom: 30px;
        }

        .testimonial-bottom {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-top: 40px;
        }

        .testimonial-bottom img {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          object-fit: cover;
        }

        .testimonial-name {
          font-size: 20px;
          font-weight: 600;
        }

        /* Right side avatar list */
        .testimonial-avatar-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
          margin-left: 40px;
        }

        .testimonial-avatar-list img {
          width: 70px;
          height: 70px;
          border-radius: 50%;
          border: 3px solid #6b46ff;
          object-fit: cover;
          cursor: pointer;
          transition: 0.3s;
        }

        .testimonial-avatar-list img.active {
          transform: scale(1.1);
          border-color: #ffb700;
        }

        /* Decorative elements */
        .decor-element {
          position: absolute;
          width: 135px;
          pointer-events: none;
          z-index: 1;
        }

        .el11 { left: 1050px; margin-top: 44%; z-index: 10; }
        .el12 { top: 625px; width: 3%; margin-left: 5%; }

        @media (max-width: 992px) {
          .testimonial-wrapper {
            flex-direction: column;
            text-align: center;
          }

          .testimonial-avatar-list {
            flex-direction: row;
            justify-content: center;
            margin-left: 0;
            margin-top: 25px;
          }

          .testimonial-left img {
            width: 100%;
            height: auto;
          }
        }
      `}</style>

      {/* ---------------------------------------------------------
                                DECOR ELEMENTS
      ---------------------------------------------------------- */}
      <img src="../images/Elements/elements17.png" className="decor-element el11" />
      <img src="../images/Elements/elements18.png" className="decor-element el12" />

      {/* ---------------------------------------------------------
                                SECTION  
      ---------------------------------------------------------- */}
      <div className="testimonial-top-badge">
        <span>📢</span> TESTIMONIALS
      </div>

      <h2 className="testimonial-title">
        Experience the Difference <br /> Through Our Clients' Eyes
      </h2>

      <div className="testimonial-wrapper">

        {/* ---------- LEFT IMAGE (CHANGES ON CLICK) ---------- */}
        <div className="testimonial-left">
          <img src={mainImage} alt="Main" />
        </div>

        {/* ---------- RIGHT TEXT CONTENT (CHANGES ON CLICK) ---------- */}
        <div>
          <div className="testimonial-card1">
            <div className="testimonial-stars">⭐⭐⭐⭐⭐</div>
            <p className="testimonial-quote">{t.message}</p>
          </div>

          <div className="testimonial-bottom">
            <img src={`http://localhost:5000${t.avatar}`} />
            <div>
              <div className="testimonial-name">{t.name}</div>
              <div>{t.designation}</div>
            </div>
          </div>
        </div>

        {/* ---------- CLICKABLE AVATAR LIST ---------- */}
        <div className="testimonial-avatar-list">
          {testimonials.slice(0, 4).map((item, i) => (
            <img
              key={item._id || i}   // ✅ ADD THIS
              src={`http://localhost:5000${item.avatar}`}
              className={active === i ? "active" : ""}
              onClick={() => setActive(i)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}