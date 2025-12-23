import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Sub from "../components/Sub";
import axios from "axios";

function Cyber() {
  const { slug } = useParams();
  const [data, setData] = useState(null);
  const [faqs, setFaqs] = useState([]);
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    // Fetch service data
    fetch(`http://localhost:5000/api/services/${slug}`)
      .then((res) => res.json())
      .then((result) => setData(result))
      .catch((err) => console.error("API Error:", err));

    // Fetch all Cyber Security FAQs from backend
    const fetchFAQs = async () => {
      try {
        const category = encodeURIComponent("Cyber Security");
        const res = await axios.get(
          `http://localhost:5000/api/faqs?category=${category}`
        );
        setFaqs(res.data); // will slice on frontend
      } catch (err) {
        console.error("FAQ API Error:", err);
      }
    };
    fetchFAQs();
  }, [slug]);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  if (!data) return <p style={{ textAlign: "center" }}>Loading...</p>;

  return (
    <div className="cyber-page">
      {/* ================= HEADER ================= */}
      <div
        className="cyber-header"
        style={{ backgroundImage: "url(/images/404-bg.png)" }}
      >
        <h1>{data.title}</h1>
        <p style={{ textAlign: "center" }}>Home › {data.title}</p>
      </div>

      {/* Decorative images */}
      <img src="/images/Elements/elements16.png" className="decor-hand" />
      <img src="/images/Elements/elements1.png" className="decor-globe" />
      <img src="/images/Elements/elements4.png" className="decor-star" />
      <img src="/images/Elements/elements5.png" className="decor-light" />

      {/* ================= CONTENT ================= */}
      <div className="cyber-container">
        <div className="cyber-image">
          <img src="/images/Services/service-img2.png" alt={data.title} />
        </div>

        <h2 className="cyber-title">{data.title}</h2>

        <div className="cyber-content">
          <p>{data.description}</p>

          <ul className="feature-list">
            {data.features?.map((item, index) => (
              <li key={index}>
                <span className="check-icon">✔</span>
                {item}
              </li>
            ))}
          </ul>

          <div className="info-box">
            <h4>{data.infoTitle}</h4>
            <p>{data.infoDescription}</p>
          </div>
        </div>

        <div className="cyber-bottom">
          <div className="bottom-card">
            <img src="/images/Services/service-img3.png" alt="Service" />
          </div>
          <div className="bottom-card">
            <img src="/images/Services/service-img4.png" alt="Service" />
          </div>
        </div>

        <h4 className="approach-title" style={{ textAlign: "justify", fontSize: "30px", fontWeight: "500" }}>{data.approachTitle}</h4>
        <p>{data.approachDescription}</p>

        {/* ================= FAQ SECTION ================= */}
        <h2
          className="faq-title"
          style={{ textAlign: "justify", marginTop: "50px", fontWeight: "500" }}
        >
          Frequently Asked Questions
        </h2>
        <p>Our IT solutions are designed to streamline your business operations, enhance security, and provide scalable infrastructure to support growth. Whether you're looking to best.</p>

        <div className="faq-container">
          {faqs.slice(0, 5).map((item, i) => (
            <div
              key={i}
              className={`faq-item ${activeIndex === i ? "active" : ""}`}
              onClick={() => toggleFAQ(i)}
            >
              <div className="faq-question">
                <span>{item.question}</span>
                <span className="icon">{activeIndex === i ? "▲" : "▼"}</span>
              </div>
              {activeIndex === i && (
                <div className="faq-answer">{item.answer}</div>
              )}
            </div>
          ))}
        </div>
      </div>

      <Sub />

      {/* ================= STYLES ================= */}
      <style>{`
        .cyber-page { font-family: Poppins, sans-serif; padding-bottom: 0px; }
        .cyber-header { position: relative; background-size: cover; background-position: center; padding: 205px 60px; text-align: center; color: white; overflow: hidden; top: -160px; z-index: -1; }
        .cyber-title { margin-top: -50px; font-size: 35px; font-weight: 500; }
        .cyber-container { width: 70%; margin: 35px auto; }
        p { text-align: justify; margin-top: 0; margin-bottom: 1rem; font-size: 18px; }
        .cyber-image img { width: 100%; margin-top: -100px; margin-bottom: 60px; border-radius: 10px; }
        .cyber-content { margin-top: 20px; font-size: 14px; color: #444; line-height: 1.7; }
        .feature-list { list-style: none; padding: 0; margin: 20px 0; display: grid; grid-template-columns: 1fr 1fr; gap: 16px 40px; }
        .feature-list li { display: flex; align-items: center; font-size: 20px; color: #333; font-weight: 500; }
        .check-icon { display: inline-flex; align-items: center; justify-content: center; width: 22px; height: 22px; margin-right: 10px; border-radius: 50%; background: linear-gradient(135deg, #6c5ce7, #4b32d1); color: #fff; font-size: 12px; flex-shrink: 0; }
        .info-box { background: #f4f3ff; border-left: 4px solid #4b32d1; padding: 14px; border-radius: 6px; margin-top: 20px; }
        .cyber-bottom { width: 100%; margin: 35px auto; display: grid; grid-template-columns: 1fr 1fr; gap: 15px; }
        .bottom-card img { width: 100%; border-radius: 8px; }
        .decor-hand { position: absolute; top: 35%; right: 0px; width: 200px; z-index: 1; }
        .decor-globe { position: absolute; top: 255px; right: 140px; width: 200px; z-index: 1; animation: rotate360 25s linear infinite; }
        .decor-star { position: absolute; top: 64px; right: -0px; width: 51%; }
        .decor-light { position: absolute; top: 170px; width: 230px; }
        @keyframes rotate360 { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }

        /* FAQ */
        .faq-container { width: 100%; margin-left: 0px; margin: 35px auto; display: grid; grid-template-columns: 1fr; gap: 15px; }
        .faq-item { background: white; border-radius: 8px; padding: 12px 18px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); cursor: pointer; color: #000; transition: 0.3s; }
        .faq-item.active { background: #4b32d1; color: white; }
        .faq-question { display: flex; justify-content: space-between; font-weight: 500; font-size: 25px; }
        .faq-answer { margin-top: 8px; font-size: 20px; line-height: 1.5; }

        @media(max-width: 850px) {
          .cyber-container, .cyber-bottom, .faq-container { width: 90%; grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}

export default Cyber;

