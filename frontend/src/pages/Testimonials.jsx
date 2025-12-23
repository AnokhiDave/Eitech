import React, { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa";
import Testimonial from "../components/Testimonial";
import TestimonialForm from "../components/TestimonialForm";
import Sub from "../components/Sub";


export default function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false); // controls modal visibility


  // Fetch testimonials from backend
  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/testimonials");
        const data = await res.json();
        if (data.success) {
          setTestimonials(data.testimonials);
        }
      } catch (err) {
        console.error("Failed to fetch testimonials:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, []);

  const addNewTestimonial = (newTestimonial) => {
    setTestimonials(prev => [newTestimonial, ...prev]);
  };

  return (
    <>
      <div className="testimonials-page">

        {/* Header */}
        <div className="testimonials-header">
          <h1>Our Testimonials</h1>
          <p>Home › Our Testimonials</p>
          <img src="src/assets/images/Elements/elements16.png" className="decor-hand" />
          <img src="src/assets/images/Elements/elements1.png" className="decor-globe" />
          <img src="src/assets/images/Elements/elements4.png" className="decor-star" />
          <img src="src/assets/images/Elements/elements5.png" className="decor-light" />
        </div>

        <Testimonial />

        {/* Submit Testimonial Button */}
        <div className="form-section">
          <button
            className="submit-btn"
            onClick={() => setShowForm(true)} // opens the modal
          >
            Submit Your Testimonial
          </button>
        </div>

        {showForm && (
          <div className="modal">
            <div className="modal-content">
              <button className="close-btn" onClick={() => setShowForm(false)}>×</button>
              <TestimonialForm 
                onAddTestimonial={addNewTestimonial} 
                onClose={() => setShowForm(false)} // <-- important
              />
            </div>
          </div>
        )}



        {/* Testimonials Section */}
        <div className="testimonials-content">
          {loading ? (
            <p className="text-center mt-10">Loading testimonials...</p>
          ) : (
            <div className="testimonial-grid">
              {testimonials.map((t, i) => (
                <div className="testimonial-card" key={i}>
                  <div className="testimonial-top">
                    <img
                      src={t.avatar ? `http://localhost:5000${t.avatar}` : "/default-avatar.png"}
                      alt={t.name}
                      className="avatar"
                    />
                    <h3>{t.name}</h3>
                    <p className="role">{t.designation}</p>
                  </div>

                  <p className="text">{t.message}</p>

                  <div className="testimonial-footer">
                    <img src="src/assets/images/Elements/elements40.png" className="google" />
                    <div className="stars">
                      {[...Array(5)].map((_, idx) => (
                        <FaStar
                          key={idx}
                          className="star"
                          color={idx < t.rating ? "#ffb400" : "#ccc"}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          <div className="pagination-wrapper">
            <button className="page-btn">{`<`}</button>
            <button className="page-number active">1</button>
            <button className="page-number">2</button>
            <button className="page-number">3</button>
            <button className="page-number">...</button>
            <button className="page-number">12</button>
            <button className="page-btn">{`>`}</button>
          </div>
        </div>

        {/* CSS */}
        <style>{`
        .testimonials-page {
          font-family: Poppins, sans-serif;
          padding-bottom: 80px;
        }
        .submit-btn {
          padding: 14px 28px;
          background-color: #5838e9; /* Purple */
          color: #fff;
          font-size: 16px;
          font-weight: 600;
          border: none;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(88, 56, 233, 0.3);
          margin: 0 0 10px;
          margin-left: 80%;
        }

        .submit-btn:hover {
          background-color: #4526b0;
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(88, 56, 233, 0.4);
        }

        .submit-btn:active {
          transform: translateY(0);
          box-shadow: 0 3px 8px rgba(88, 56, 233, 0.3);
        }
                /* PAGINATION SECTION */
        .pagination-wrapper {
          display: flex;
          justify-content: center;
          align-items: center;
          margin-top: 60px;
          gap: 10px;
          window.scrollTo({ top: 0, behavior: "smooth" });

        }

        .page-btn,
        .page-number {
          border: none;
          padding: 10px 16px;
          border-radius: 10px;
          background: #f4f6ff;
          font-size: 16px;
          font-weight: 700;
          color: #2d2c47;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .page-btn:hover,
        .page-number:hover {
          transform: translateY(-2px);
          background: #5838e9;
          color: white;
        }

        .page-number.active {
          background: #5838e9;
          color: white;
          box-shadow: 0 4px 10px rgba(90, 64, 255, 0.3);
        }

        .testimonials-header {
          position: relative;
          background-image: url('src/assets/Images/Hero/hero-bg1.png');
          background-size: cover;
          background-position: center;
          padding: 200px 60px;
          text-align: center;
          color: white;
          overflow: hidden;
          top: -125px;
          z-index: -1;
          overflow-x: hidden; /* PREVENT SIDE SCROLL */
          margin-bottom: -155px
        }
        .testimonials-header h1 { font-size: 36px; font-weight: 600; }
        .testimonials-header p { margin-top: 8px; opacity: 0.9; }

        .decor-hand, .decor-globe, .decor-star, .decor-light {
          position: absolute;
          z-index: 1;
        }
        .decor-hand { top: 35%; right: 0; width: 200px; z-index: 2; }
        .decor-hand { top: 35%; right: 0; width: 200px; z-index: 2; }
        .decor-globe { top: 255px; right: 140px; width: 200px; z-index: 2; animation: rotate360 25s linear infinite; }
        .decor-star { top: 64px; right: 0; width: 50%; }
        .decor-light { top: 170px; left: 0; width: 230px; }

        @keyframes rotate360 { 0% { transform: rotate(0deg);} 100% { transform: rotate(360deg);} }

        .testimonial-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 25px;
          padding: 0 60px;
        }

        .testimonial-card {
          background: #fff;
          border-radius: 14px;
          padding: 30px;
          box-shadow: 0 8px 25px rgba(0,0,0,0.1);
          transition: 0.3s ease-in-out;
        }
        .testimonial-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 30px rgba(0,0,0,0.15);
        }

        .testimonial-top { text-align: center; margin-bottom: 10px; }
        .testimonial-top img { width: 60px; height: 60px; border-radius: 50%; margin-bottom: -60px; margin-right: 210px;}
        .testimonial-top h3 { font-size: 18px; font-weight: 600; margin-bottom: 4px; }
        .role { font-size: 14px; color: #777; margin-bottom: 12px; }
        .text { font-size: 14px; color: #444; line-height: 1.6; }

        .testimonial-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 20px;
        }

        .google { width: 70px; }
        .stars { display: flex; gap: 3px; }
        .star { color: #ffb400; font-size: 18px; }

        .modal {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(0,0,0,0.5);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 9999;
        }

        .modal-content {
          background: #fff;
          padding: 20px;
          border-radius: 12px;
          width: 90%;
          max-width: 500px;
          position: relative;
        }

        .close-btn {
          position: absolute;
          top: 10px;
          right: 12px;
          font-size: 22px;
          border: none;
          background: none;
          cursor: pointer;
        }


        @media(max-width:1024px){
          .testimonial-grid { grid-template-columns: repeat(2,1fr); }
        }
        @media(max-width:650px){
          .testimonial-grid { grid-template-columns: 1fr; padding: 0 20px; }
        }
      `}</style>
      </div>

      <Sub />
    </>
  );
}
