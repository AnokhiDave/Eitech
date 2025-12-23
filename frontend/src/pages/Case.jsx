import React, { useEffect, useState } from "react";
import Sub from "../components/Sub";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

export default function CasePage() {
  const navigate = useNavigate();
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/cases")  // your backend URL
      .then((res) => res.json())
      .then((data) => {
        setCases(data);
        setLoading(false);
      })
      .catch((err) => console.error("Error fetching cases:", err));
  }, []);

  if (loading) return <p>Loading cases...</p>;

  return (
    <>
      <div className="case-page">
        <div className="case-header">
          <h1>Case Studies</h1>
          <p>Home › Case Studies</p>
          <img src="../images/Elements/elements16.png" className="decor-hand" />
          <img src="../images/Elements/elements1.png" className="decor-globe" />
          <img src="../images/Elements/elements4.png" className="decor-star" />
          <img src="../images/Elements/elements5.png" className="decor-light" />
        </div>

        <div className="case-container">
          {cases.map((item, i) => (
            <div className="case-card" key={i}>
              <img
                src={item.img.startsWith("http") ? item.img : `http://localhost:5000${item.img}`}
                className="case-img"
                alt={item.title}
              />
              <div className="case-content">
                <span className="case-badge">{item.badge}</span>
                <h3>{item.title}</h3>
              </div>
              <button className="case-arrow"  onClick={() => navigate(`/CaseDetails/${item._id}`)}>
                <FaArrowUpRightFromSquare size={20} />
              </button>
            </div>
          ))}
        </div>
        {/* STYLE SECTION */}
      <style>{`
        .case-page {
          font-family: Poppins, sans-serif;
          padding-bottom: 50px;
        }

        /* HEADER */
        .case-header {
          position: relative;
          background-image: url('../images/Hero/hero-bg1.png');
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
        .case-header h1 {
          font-size: 36px;
          font-weight: 600;
        }

        .case-header p {
          margin-top: 8px;
          opacity: 0.9;
        }

        /* Decorative Elements */
        .decor-hand { position: absolute; top: 25%; right: 0px; width: 200px; z-index: 1; }
        .decor-globe { position: absolute; top: 255px; right: 140px; width: 225px; z-index: 1; animation: rotate360 25s linear infinite; }
        .decor-star { position: absolute; top: 5px; right: 0px; width: 51%; }
        .decor-light { position: absolute; top: 140px; width: 230px; left: 0; }

        .case-container {
            display: flex;
            flex-wrap: wrap;       /* allow wrapping on smaller screens */
            gap: 30px;             /* spacing between cards */
            margin: 0 auto 0;   /* top margin and center horizontally */
            max-width: 1200px;     /* optional: limit container width */
            justify-content: center; /* center cards in row */
        }

        .case-card {
            flex: 1 1 calc(50% - 30px); /* 2 cards per row */
            border-radius: 22px;
            overflow: hidden;
            min-width: 280px;
            max-width: 600px;
            position: relative;         /* for absolute children */
            background: #fff;
            transition: transform 0.3s;
        }

        .case-card:hover {
            transform: translateY(-5px); /* subtle hover effect */
        }

        .case-img {
            width: 100%;
            height: 380px;
            object-fit: cover;
            border-radius: 22px;
        }

        .case-content {
            position: relative;          /* make it part of card flow */
            margin-top: -50px;           /* overlap bottom of image slightly */
            margin-left: 30px;
            background: #fff;
            width: 80%;
            padding: 20px 25px 25px 25px;
            border-radius: 16px;
            box-shadow: 0 2px 5px rgba(0, 0, 0, 0.12);
        }

        .case-badge {
            background: #f0edff;
            color: #6b46ff;
            padding: 4px 12px;
            border-radius: 8px;
            font-size: 13px;
            font-weight: 500;
        }

        .case-content h3 {
            margin-top: 10px;
            font-size: 20px;
            font-weight: 600;
        }

        .case-arrow {
            position: absolute;
            right: 70px;
            bottom: 85px;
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

        @keyframes rotate360 {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @media (max-width: 850px) {
        .case-card {
            flex: 1 1 100%;  /* stack cards on smaller screens */
        }

        .case-container {
            gap: 20px;
            margin: 20px auto 0;
        }
        }
      `}</style>
      </div>
      <Sub />
    </>
  );
}