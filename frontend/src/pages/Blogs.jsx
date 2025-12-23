import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import Sub from "../components/Sub";

export default function Blogs() {
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/blogs")
     
      .then((res) => {
        setBlogs(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p style={{ textAlign: "center" }}>Loading blogs...</p>;
  }

  return (
    <>
      <div className="blogs-page">

        {/* HEADER */}
        <div className="blogs-header">
          <h1>Blogs</h1>
          <p>Home › Blogs</p>

          {/* Decorative images */}
          <img src="/images/Elements/elements16.png" className="decor-hand" />
          <img src="/images/Elements/elements1.png" className="decor-globe" />
          <img src="/images/Elements/elements4.png" className="decor-star" />
          <img src="/images/Elements/elements5.png" className="decor-light" />
        </div>

        {/* BLOG CARDS */}
        <div className="blog-row">
          {blogs.map((blog) => (
            <div key={blog._id} className="blog-card">
              <img src={`http://localhost:5000${blog.mainImage}`} alt={blog.title} />

              {/* LINK TO DETAILS */}
              <button className="blog-arrow"  onClick={() => navigate(`/BlogDetails/${blog._id}`)}>
                <i className="fas fa-arrow-up-right-from-square"></i>
              </button>

              <div className="blog-content">
                <div className="blog-meta">
                  <span>
                    <i className="far fa-calendar"></i> {blog.date}
                  </span>
                  <span>
                    <i className="far fa-user"></i>{" "}
                    {blog.author || "Admin"}
                  </span>
                </div>

                <div className="blog-title-text">{blog.title}</div>

                <div className="blog-description">
                  {blog.description?.[0]?.slice(0, 120)}...
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* STYLE SECTION (UNCHANGED) */}
        <style>{`
          .blogs-page {
            font-family: Poppins, sans-serif;
            padding-bottom: 50px;
          }

          .blogs-header {
            position: relative;
            background-image: url('../images/Hero/hero-bg1.png');
            background-size: cover;
            background-position: center;
            padding: 200px 60px;
            text-align: center;
            color: white;
            top: -125px;
            z-index: -1;
            overflow: hidden;
          }

          .blogs-header h1 {
            font-size: 36px;
            font-weight: 600;
          }

          .blogs-header p {
            margin-top: 8px;
            opacity: 0.9;
          }

          .decor-hand { position: absolute; top: 25%; right: 0px; width: 200px; }
          .decor-globe { position: absolute; top: 255px; right: 140px; width: 225px; animation: rotate360 25s linear infinite; }
          .decor-star { position: absolute; top: 5px; right: 0px; width: 51%; }
          .decor-light { position: absolute; top: 140px; width: 230px; left: 0; }

          .blog-row {
            display: flex;
            justify-content: center;
            gap: 30px;
            flex-wrap: wrap;
          }

          .blog-card {
            position: relative;
            width: 625px;
            border-radius: 20px;
            overflow: hidden;
          }

          .blog-card img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }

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
          }

          .blog-meta {
            display: flex;
            gap: 18px;
            font-size: 14px;
            margin-bottom: 10px;
            color: #5c5c5c;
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

          .blog-arrow {
            position: absolute;
            bottom: 180px;
            right: 25px;
            width: 55px;
            height: 55px;
            background: #5a2edd;
            color: white;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 18px;
            transition: 0.3s;
            z-index: 1;
          }

          .blog-arrow:hover {
            background: #4017c8;
          }

          @keyframes rotate360 {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>

      <Sub />
    </>
  );
}