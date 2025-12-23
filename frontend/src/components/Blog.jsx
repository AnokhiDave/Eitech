import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "@fortawesome/fontawesome-free/css/all.min.css";

export default function BlogSection() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/blogs") // Your backend API endpoint
      .then((res) => {
        setBlogs(res.data);
        setBlogs(res.data.slice(0, 2)); 
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching blogs:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p style={{ textAlign: "center" }}>Loading blogs...</p>;

  return (
    <div className="blog-section">

      <style>{`
        .blog-section {
          padding: 100px 6%;
          text-align: center;
          font-family: 'Poppins', sans-serif;
        }

        .blog-badge {
          display: inline-block;
          background: #f3ecff;
          color: #5a2edd;
          padding: 6px 18px;
          border-radius: 6px;
          font-weight: 600;
          margin-bottom: 20px;
        }

        .blog-title {
          font-size: 40px;
          font-weight: 700;
          color: #0c1141;
          margin-bottom: 50px;
        }

        .blog-row {
          display: flex;
          justify-content: center;
          gap: 30px;
          flex-wrap: wrap;
        }

        /* MAIN BLOG IMAGE BOX */
        .blog-card {
          position: relative;
          width: 625px;
          height: 440x;
          border-radius: 20px;
          overflow: hidden;
        }

        .blog-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        /* CONTENT BOX OVERLAY */
        .blog-content {
          position: absolute;
          bottom: 25px;
          left: 50%;
          transform: translateX(-50%);
          width: 85%;
          background: white;
          border-radius: 16px;
          padding: 20px 25px;
          box-shadow: 0 6px 18px rgba(0,0,0,0.1);
          text-align: left;
        }

        .blog-meta {
          display: flex;
          align-items: center;
          gap: 18px;
          font-size: 14px;
          color: #5c5c5c;
          margin-bottom: 10px;
        }

        .blog-title-text {
          font-size: 20px;
          font-weight: 700;
          margin-bottom: 10px;
          color: #0c1141;
        }

        .blog-description {
          font-size: 14px;
          color: #555;
        }

        /* ARROW BUTTON */
        .blog-arrow {
          position: absolute;
          bottom: 180px;
          right: 25px;
          width: 55px;
          height: 55px;
          z-index: 10;
          background: #5a2edd;
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          cursor: pointer;
          transition: 0.3s;
        }

        .blog-arrow:hover {
          background: #4017c8;
        }

        /* READ MORE BUTTON */
        .blog-button {
          display: inline-block;
          margin-top: 80px;
          background: #5a2edd;
          padding: 14px 30px;
          border-radius: 8px;
          color: white;
          font-weight: 600;
          cursor: pointer;
          transition: 0.3s;
          text-decoration: none;
        }

        .blog-button:hover {
          background: #4017c8;
        }

        /* RESPONSIVE */
        @media (max-width: 768px) {
          .blog-title {
            font-size: 28px;
          }

          .blog-card {
            width: 100%;
            height: 300px;
          }

          .blog-content {
            width: 90%;
          }
        }
      `}</style>

      {/* SECTION HEADER */}
      <div className="blog-badge"><i className="fas fa-book"></i> OUR BLOG</div>
      <h2 className="blog-title">Stay Updated with the Latest in IT Solutions</h2>

      {/* BLOG CARDS */}
      <div className="blog-row">
        {blogs.map((item) => (
          <div key={item._id} className="blog-card">
            <img src={`http://localhost:5000${item.mainImage}`} alt={item.title} />


            <button className="blog-arrow"  onClick={() => navigate(`/BlogDetails/${item._id}`)}>
                <i className="fas fa-arrow-up-right-from-square"></i>
            </button>

            <div className="blog-content">
              <div className="blog-meta">
                <span><i className="far fa-calendar"></i> {item.date}</span>
                <span><i className="far fa-user"></i> {item.author || "Admin"}</span>
              </div>

              <div className="blog-title-text">{item.title}</div>
              <div className="blog-description">{item.description?.[0]?.slice(0, 120)}...</div>
            </div>
          </div>
        ))}
      </div>

      <Link to="/blogs" className="blog-button">
        Read More Blog And News <i className="fas fa-arrow-up-right-from-square"></i>
      </Link>
    </div>
  );
}