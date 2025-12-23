import React, { useState, useEffect } from "react";
import axios from "axios";
import Sub from "../components/Sub";

function FAQs() {
  const [faqs, setFaqs] = useState([]);
  const [activeIndex, setActiveIndex] = useState(null);
  const [activeTab, setActiveTab] = useState("All");

  const tabs = [
    "All",
    "Cyber Security",
    "Help Desk Solution",
    "Software Development",
    "Cloud Solution",
    "Data Protection",
  ];

  useEffect(() => {
    const fetchFAQs = async () => {
      try {
        const url =
          activeTab === "All"
            ? "http://localhost:5000/api/faqs"
            : `http://localhost:5000/api/faqs/${activeTab}`;
        const res = await axios.get(url);
        setFaqs(res.data);
      } catch (error) {
        console.log("Error fetching FAQs:", error);
      }
    };
    fetchFAQs();
  }, [activeTab]);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="faq-page">
      <div className="faq-header">
        <h1>FAQ Question</h1>
        <p>Home › FAQ Question</p>
      </div>
            {/* Decorative images */}
      <img src="src/assets/images/Elements/elements16.png" className="decor-hand" />
      <img src="src/assets/images/Elements/elements1.png" className="decor-globe" />
      <img src="src/assets/images/Elements/elements4.png" className="decor-star" />
      <img src="src/assets/images/Elements/elements5.png" className="decor-light" />


      <h2 className="faq-title">Frequently Asked Question</h2>

      <div className="tabs">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={activeTab === tab ? "tab active" : "tab"}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="faq-container">
        {faqs.map((item, i) => (
          <div
            key={i}
            className={`faq-item ${activeIndex === i ? "active" : ""}`}
            onClick={() => toggleFAQ(i)}
          >
            <div className="faq-question">
              <span>{item.question}</span>
              <span className="icon">{activeIndex === i ? "▲" : "▼"}</span>
            </div>
            {activeIndex === i && <div className="faq-answer">{item.answer}</div>}
          </div>
        ))}
      </div>

      <br />
      <Sub />
            <style>{`
        .faq-page {
          font-family: Poppins, sans-serif;
          padding-bottom: 0px;
        }

        .faq-header {
          position: relative;
          background-image: url('src/assets/images/404-bg.png');
          background-size: cover;
          background-position: center;
          padding: 205px 60px;
          text-align: center;
          color: white;
          overflow: hidden;
          top: -160px;
          z-index: -1;
          overflow-x: hidden;
        }

        .faq-title {
          text-align: center;
          margin-top: -50px;
          font-size: 28px;
          font-weight: 600;
        }

        .tabs {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 25px;
        }

        .tab {
          padding: 8px 18px;
          background: #f0f0ff;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          transition: 0.3s;
        }

        .tab.active {
          background: #4b32d1;
          color: white;
        }

        .faq-container {
          width: 70%;
          margin: 35px auto;
          display: grid;
          grid-template-columns: 1fr;
          gap: 15px;
        }

        .faq-item {
          background: white;
          border-radius: 8px;
          padding: 12px 18px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          cursor: pointer;
          color: #000;
          transition: 0.3s;
        }

        .faq-item.active {
          background: #4b32d1;
          color: white;
        }

        .faq-item.active .faq-answer {
          color: white;
        }

        .faq-item.active .faq-question {
          color: white;
        }

        .faq-question {
          display: flex;
          justify-content: space-between;
          font-weight: 500;
          font-size: 25px;
        }

        .faq-answer {
          margin-top: 8px;
          font-size:20px;
          line-height: 1.5;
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

        @media(max-width: 850px) {
          .faq-container {
            width: 90%;
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

export default FAQs;
