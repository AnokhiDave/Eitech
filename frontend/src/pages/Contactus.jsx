import React, { useState } from "react";
import { MdEmail, MdPhone, MdAccessTime } from "react-icons/md";
import Sub from "../components/Sub";

export default function ContactUs() {

  // ---------------- FORM STATE ----------------
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });

  // Change Handler
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit Handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    const data = await res.json();
    if (data.success) {
      alert("Form Submitted Successfully!");
      setFormData({
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
        service: "",
        message: "",
      });
    } else {
      alert("Something went wrong!");
    }
  };

  return (
    <div className="contact-page">

      {/* HEADER SECTION */}
      <div className="contact-header">
        <h1>Contact Us</h1>
        <p>Home › Contact Us</p>

        <img src="src/assets/images/Elements/elements16.png" className="decor-hand" />
        <img src="src/assets/images/Elements/elements1.png" className="decor-globe" />
        <img src="src/assets/images/Elements/elements4.png" className="decor-star" />
        <img src="src/assets/images/Elements/elements5.png" className="decor-light" />
      </div>

      {/* MAIN CONTACT CONTENT */}
      <div className="contact-section">

        <div className="question-center">
          <div className="question-badge">
            <span>💬</span> HAVE ANY QUESTION? REACH OUT!
          </div>
          <h2 className="question-title">Let's Discuss Your IT Needs</h2>
        </div>

        {/* TOP INFO BOXES */}
        <div className="top-boxes">

          <div className="box">
            <div className="icon-circle"><MdEmail className="icon" /></div>
            <div><h4>Our Email</h4><p>asktechdls@gmail.com</p></div>
          </div>

          <div className="box">
            <div className="icon-circle"><MdPhone className="icon" /></div>
            <div><h4>Phone</h4><p>+123 456 7890</p></div>
          </div>

          <div className="box">
            <div className="icon-circle"><MdAccessTime className="icon" /></div>
            <div><h4>Schedule</h4><p>Sunday – Fri, 9 AM – 6 PM</p></div>
          </div>

        </div>

        {/* IMAGE + FORM SECTION */}
        <div className="contact-grid">
          <img
            src="src/assets/images/others-img2.png"
            className="contact-img"
            alt="Contact Team"
          />

          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>Get In Touch Now</h3>

            <input type="text" placeholder="First Name*" name="firstName" value={formData.firstName} onChange={handleChange} required />
            <input type="text" placeholder="Last Name*" name="lastName" value={formData.lastName} onChange={handleChange} required />
            <input type="text" placeholder="Phone Number*" name="phone" value={formData.phone} onChange={handleChange} required />
            <input type="email" placeholder="Email Address*" name="email" value={formData.email} onChange={handleChange} required />

            <select name="service" value={formData.service} onChange={handleChange} required>
              <option value="">Service Type*</option>
              <option>Web Development</option>
              <option>Cyber Security</option>
              <option>Cloud Solution</option>
            </select>

            <textarea placeholder="Your Message" name="message" value={formData.message} onChange={handleChange} required />

            <button type="submit" className="send-btn">Get Started Now →</button>
          </form>
        </div>
      </div>

      <br />
      <Sub />

   {/* STYLE SECTION */}
      <style>{`
        .contact-page {
          font-family: Poppins, sans-serif;
          padding-bottom: 0px;
        }

        .question-center {
          width: 100%;
          text-align: center;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          margin-bottom: 40px;
        }

        /* BADGE */
        .question-badge {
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
        .question-title {
          font-size: 30px;
          font-weight: 600;
          color: #0f0f25;
          line-height: 1.25;
          margin-bottom: 20px;
        }

        /* HEADER */
        .contact-header {
          position: relative;
          background-image: url('src/assets/images/404-bg.png');
          background-size: cover;
          background-position: center;
          padding: 205px 60px;
          text-align: center;
          color: white;
          top: -125px;
          z-index: -1;
        }

        .contact-header h1 {
          font-size: 36px;
          font-weight: 600;
        }

        .contact-header p {
          margin-top: 8px;
          opacity: 0.9;
        }

        /* Decorative Elements */
        .decor-hand { position: absolute; top: 35%; right: 0px; width: 200px; z-index: 1; }
        .decor-globe { position: absolute; top: 255px; right: 140px; width: 200px; animation: rotate360 25s linear infinite; z-index: 1; }
        .decor-star { position: absolute; top: 64px; right: 0px; width: 51%; }
        .decor-light { position: absolute; top: 170px; width: 230px; left: 0; }

        @keyframes rotate360 {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        /* CONTACT CONTENT */
        .contact-section {
          margin-top: -100px;
        }

        /* TOP INFO BOXES */
        .top-boxes {
          display: flex;
          justify-content: center;
          gap: 25px;
          margin-bottom: 40px;
          flex-wrap: wrap;
        }

        /* Single Box */
        .box {
          display: flex;
          align-items: center;
          gap: 15px;
          background: #f4f2ff;
          padding: 18px 25px;
          border-radius: 12px;
          width: 270px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.08);
        }

        /* Icon circle */
        .icon-circle {
          width: 55px;
          height: 55px;
          background: #4b32d1;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .icon {
          color: white;
          font-size: 26px;
        }

        .box h4 {
          font-size: 18px;
          font-weight: 600;
          margin: 0;
        }

        .box p {
          font-size: 14px;
          margin: 3px 0 0;
          color: #555;
        }

        /* GRID */
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
          width: 80%;
          margin: auto;
        }

        .contact-img {
          width: 100%;
          border-radius: 12px;
        }

        /* FORM */
        .contact-form {
          background: #EFF1FF;
          padding: 25px;
          border-radius: 12px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }

        .contact-form h3 {
          margin-bottom: 20px;
          font-size: 20px;
          font-weight: 600;
        }

        .contact-form input,
        .contact-form select,
        .contact-form textarea {
          width: 100%;
          padding: 10px;
          margin: 7px 0;
          border-radius: 6px;
          border: 1px solid #ccc;
          font-size: 14px;
        }

        textarea {
          height: 90px;
        }

        .send-btn {
          width: 100%;
          background: #4b32d1;
          color: white;
          padding: 12px;
          margin-top: 12px;
          border: none;
          cursor: pointer;
          border-radius: 8px;
          font-weight: 500;
        }

        @media(max-width: 900px) {
          .contact-grid {
            grid-template-columns: 1fr;
            width: 90%;
          }
        }

      `}</style>
    </div>
  );
}
