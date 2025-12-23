import React, { useRef, useEffect, useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { FaBriefcase } from "react-icons/fa";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import axios from "axios"; // for API requests
import { useNavigate } from "react-router-dom";

export default function CaseStudy() {
  const navigate = useNavigate();
  const sliderRef = useRef(null);
  const [caseStudies, setCaseStudies] = useState([]);

  const slideWidth = 350 + 25; // slide width + gap

  // Fetch data from backend
  useEffect(() => {
    const fetchCases = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/cases"); // your backend endpoint
        setCaseStudies(res.data);
      } catch (err) {
        console.error("Failed to fetch cases:", err);
      }
    };
    fetchCases();
  }, []);

  // Auto scroll effect
  useEffect(() => {
    if (caseStudies.length === 0) return;
    const slider = sliderRef.current;
    slider.scrollLeft = slideWidth;
    const auto = setInterval(() => scrollRight(), 2000);
    return () => clearInterval(auto);
  }, [caseStudies]); // run only when data is ready

  const scrollLeft = () => {
    const slider = sliderRef.current;
    if (slider.scrollLeft <= 0) slider.scrollLeft = slider.scrollWidth - 2 * slideWidth;
    slider.scrollBy({ left: -slideWidth, behavior: "smooth" });
  };

  const scrollRight = () => {
    const slider = sliderRef.current;
    if (slider.scrollLeft >= slider.scrollWidth - slider.offsetWidth) slider.scrollLeft = slideWidth;
    slider.scrollBy({ left: slideWidth, behavior: "smooth" });
  };

  // duplicate slides for infinite scroll
  const slides = [...caseStudies, ...caseStudies, ...caseStudies];

  return (
    <div className="case-studies">
      {/* HEADER */}
      <div className="case-study-header">
        <div className="case-study-tag">
          CASE STUDIES
        </div>

        <h2 className="case-study-title">Our Latest Case Studies</h2>
        <div className="nav-buttons">
          <button onClick={scrollLeft} className="nav-btn"><FaArrowLeft /></button>
          <button onClick={scrollRight} className="nav-btn"><FaArrowRight /></button>
        </div>
      </div>

      {/* SLIDER */}
      <div className="slider-container" ref={sliderRef}>
        {slides.map((item, idx) => (
          <div className="slide-card" key={`${item.title}-${idx}`}>
            <img
              src={`http://localhost:5000${item.img}`}
              className="case-img"
              alt={item.title}
            />
            <div className="slide-info">
              <span className="slide-tag">{item.badge || "#CloudFlex Solution"}</span>
              <h4>{item.title}</h4>
              <button className="case-arrow"  onClick={() => navigate(`/CaseDetails/${item._id}`)}>
                <FaArrowUpRightFromSquare size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* CSS remains the same */}
      <style>{`
        .case-arrow {
          position: absolute;
          left: 250px;
          bottom: 50px;
          width: 48px;
          height: 48px;
          background: linear-gradient(135deg, #6b46ff, #7f4cff);
          border: none;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          transition: transform 0.3s;
        }

        .case-arrow:hover {
          transform: scale(1.1);
        }

        .case-studies {
          padding: 50px 0;
          background: #f8f9ff ;
        }

        /* HEADER */
        .case-study-header {
          text-align: center;
          margin-bottom: 40px;
        }

        .case-study-title {
          font-size: 40px;
          font-weight: 700;
          margin-bottom: 35px;
        }

        .case-study-tag {
          background: #e7e5ff;
          padding: 6px 14px;
          color: #6a5cff;
          font-size: 14px;
          border-radius: 6px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          margin-bottom: 10px;
          font-weight: 600;
        }

        .nav-buttons {
          justify-self: end;
          display: flex;
          gap: 15px;
        }
        .nav-btn {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: white;
          border: none;
          box-shadow: 0 5px 15px rgba(0,0,0,0.1);
          cursor: pointer;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        /* SLIDER */
        .slider-container {
          display: flex;
          gap: 25px;
          overflow-x: auto;
          scroll-behavior: smooth;
          padding: 20px 0;
          scroll-snap-type: x mandatory;
          scrollbar-width: none;
        }
        .slider-container::-webkit-scrollbar { display: none; }

        /* CARDS */
        .slide-card {
          min-width: 350px;
          border-radius: 16px;
          overflow: hidden;
          background: #fff;
          box-shadow: 0 8px 25px rgba(0,0,0,0.1);
          position: relative;
          scroll-snap-align: center;
        }
        .slide-card img {
          width: 100%;
          height: 250px;
          object-fit: cover;
        }

        /* Card Info */
        .slide-info {
          position: absolute;
          bottom: 15px;
          left: 15px;
          padding: 10px 14px;
          background: rgba(255,255,255,0.95);
          border-radius: 10px;
          width: 80%;
        }
        .slide-tag {
          font-size: 12px;
          color: #6e5dfc;
        }
        .slide-card h4 {
          margin: 5px 0 0 0;
          font-size: 16px;
          font-weight: 600;
        }

        /* RESPONSIVE */
        @media (max-width: 1024px) {
          .slide-card { min-width: 300px; }
        }
        @media (max-width: 768px) {
          .case-header {
            grid-template-columns: 1fr;
            row-gap: 15px;
            text-align: center;
          }
          .tag {
            justify-self: center;
          }
          .nav-buttons {
            justify-self: center;
          }
          .slide-card { min-width: 260px; }
        }
      `}</style>
    </div>
  );
}