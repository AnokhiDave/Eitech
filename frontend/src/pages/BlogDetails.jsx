import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Sub from "../components/Sub";

export default function BlogDetails() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  const [comments, setComments] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  /* FETCH BLOG */
  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/blogs/${id}`)
      .then((res) => {
        setBlog(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  /* FETCH COMMENTS (ONLY THIS BLOG ID) */
  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/comments/${id}`)
      .then((res) => setComments(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:5000/api/comments", {
      blogId: id,
      name: formData.name,
      email: formData.email,
      message: formData.message,
    });

    setFormData({ name: "", email: "", message: "" });

    const res = await axios.get(
      `http://localhost:5000/api/comments/${id}`
    );
    setComments(res.data);
  };

  if (loading) return <p style={{ textAlign: "center" }}>Loading...</p>;
  if (!blog) return <p style={{ textAlign: "center" }}>Blog not found</p>;
  return (
    <>
    <div className="blogs-page">

      {/* HEADER SECTION (same as FAQ header) */}
      <div className="blogs-header">
        <h1>{blog.title}</h1>
        <p>Home › Blogs › {blog.title}</p>

        {/* Decorative images */}
        <img src="../images/Elements/elements16.png" className="decor-hand" />
        <img src="../images/Elements/elements1.png" className="decor-globe" />
        <img src="../images/Elements/elements4.png" className="decor-star" />
        <img src="../images/Elements/elements5.png" className="decor-light" />
      </div>

      <div className="blog-details">
        {/* Header Image */}
        <div className="blog-header">
          <img src={`http://localhost:5000${blog.mainImage}`} alt={blog.title} />

        </div>

        {/* Meta */}
        <div className="blog-meta">
          <span className="blog-badge">{blog.badge}</span>
          <span>{blog.date}</span>
          <span>💬 {blog.commentsCount} Comments</span>
        </div>

        {/* Title */}
        <h1 className="blog-title">{blog.title}</h1>

        {/* Description */}
        {blog.description?.map((text, index) => (
          <p key={index} className="blog-desc">
            {text}
          </p>
        ))}

        {/* IMAGE GRID */}
        {blog.images?.length > 0 && (
          <div className="image-grid">
            {blog.images.map((img, i) => (
             <img key={i} src={`http://localhost:5000${img}`} alt={`grid-${i}`} />
            ))}
          </div>
        )}

        {/* Section */}
        {blog.sectionTitle && (
          <div className="blog-section">
            <h1 className="blog-title">{blog.sectionTitle}</h1>
            {blog.sectionContent?.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        )}

        {/* Video Section */}
        {blog.videoImage && (
          <div className="blog-section">
            <div className="video-box">
              <img src={`http://localhost:5000${blog.videoImage}`} alt="Video" />
              <div className="play-btn">▶</div>
            </div>
            {blog.videoTitle && (
              <h1 className="blog-title">{blog.videoTitle}</h1>
            )}

            {blog.videoDescription?.map((text, index) => (
              <p key={index}>{text}</p>
            ))}
          </div>
        )}

        {/* TAGS + SOCIAL */}
        <div className="tags-social-row">
          <div className="blog-tags">
            <h3>Tags:</h3>
            {blog.tags?.map((tag, i) => (
              <span key={i} className="tag">#{tag}</span>
            ))}
          </div>

          <div className="social">
            <h3>Socials:</h3>
            <span>f</span>
            <span>in</span>
            <span>x</span>
          </div>
        </div>
      </div>

      <div className="comments-wrapper">
        {/* COMMENTS */}
        <h2 className="comments-title">
          Blog Comments ({comments.length})
        </h2>

        {comments.map((comment) => (
          <div className="comment-box" key={comment._id}>
            <div className="comment-avatar">
              <img src="../Images/Testimonial/testimonial-img2.png" alt="" />
            </div>

            <div className="comment-content">
              <div className="comment-meta">
                <span className="comment-date">
                  📅 {new Date(comment.createdAt).toDateString()}
                </span>
                <span className="reply-btn">↪ Reply</span>
              </div>

              <div className="comment-name">{comment.name}</div>

              <p className="comment-text">
                {comment.message}
              </p>
            </div>
          </div>
        ))}

        {/* REPLY FORM */}
        <div className="reply-section">
          <h2 className="reply-title">Leave A Reply Now</h2>

          <div className="reply-box">
            <h4>Send Us A Message</h4>

            <form className="reply-form" onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>

              <button className="reply-btn-submit">
                Leave A Reply ↗
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* STYLE SECTION */}
      <style>{`
        .blogs-page {
          font-family: Poppins, sans-serif;
          padding-bottom: 50px;
        }

        /* HEADER */
        .blogs-header {
          position: relative;
          background-image: url('../images/Hero/hero-bg1.png');
          background-size: cover;
          background-position: center;
          padding: 200px 60px;
          text-align: center;
          color: white;
          overflow: hidden;
          top: -125px;
          z-index: -1;
          overflow-x: hidden; /* PREVENT SIDE SCROLL */
        }

        /* Header Text */
        .blogs-header h1 {
          font-size: 36px;
          font-weight: 600;
        }

        .blogs-header p {
          margin-top: 8px;
          opacity: 0.9;
        }

        /* Decorative Elements */
        .decor-hand { position: absolute; top: 25%; right: 0px; width: 200px; z-index: 1; }
        .decor-globe { position: absolute; top: 255px; right: 140px; width: 225px; z-index: 1; animation: rotate360 25s linear infinite; }
        .decor-star { position: absolute; top: 5px; right: 0px; width: 51%; }
        .decor-light { position: absolute; top: 140px; width: 230px; left: 0; }

        .blog-details {
          max-width: 900px;
          margin: 0px 380px 40px;
          font-family: "Poppins", sans-serif;
          color: #333;
        }

        .blog-header img {
          width: 100%;
          border-radius: 12px;
        }

        .blog-meta {
          display: flex;
          gap: 15px;
          font-size: 14px;
          margin: 15px 0;
          align-items: center;
          flex-wrap: wrap;
        }

        .blog-badge {
          background: #6c63ff;
          color: #fff;
          padding: 4px 10px;
          border-radius: 6px;
          font-size: 13px;
        }

        .blog-title {
          font-size: 32px;
          font-weight: 600;
          margin: 20px 0;
          color: #050734;
        }

        .blog-desc {
          font-size: 16px;
          line-height: 1.8;
          margin-bottom: 30px;
          color: black;
        }

        .blog-section {
          margin-bottom: 40px;
        }

        .blog-section p {
          font-size: 16px;
          line-height: 1.7;
          color: black;
        }

        .image-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 20px;
          margin-top: 20px;
        }

        .image-grid img {
          width: 100%;
          border-radius: 12px;
        }

        .video-box {
          position: relative;
          margin-top: 20px;
        }

        .video-box img {
          width: 100%;
          border-radius: 12px;
        }

        .play-btn {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 60px;
          height: 60px;
          background: #6c63ff;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          font-size: 22px;
          cursor: pointer;
        }

        .blog-tags {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-top: 30px;
        }

        .tag {
          background: #eff1ff;
          padding: 10px 15px;
          font-size: 14px;
        }

        .social {
          margin-top: 30px;
          display: flex;
          gap: 15px;
        }

        .social span {
          width: 36px;
          height: 36px;
          background: #eff1ff;
          color: #050734;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          cursor: pointer;
          font-size: 18px;
        }

        .tags-social-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 40px;
          flex-wrap: wrap;
          border-top: 1px solid #E6E6EB;    
        }

        /* Tags side */
        .blog-tags {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        /* Social side */
        .social {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .blog-tags h3,
        .social h3 {
          margin-right: 10px;
          font-size: 20px;
          color: #050734;
        }

        .comments-wrapper {
          max-width: 900px;
          margin: 40px 380px 40px;
          font-family: Poppins, sans-serif;
        }

        .comments-title {
          font-size: 28px;
          font-weight: 600;
          color: #050734;
          margin-bottom: 30px;
        }

        .comment-box {
          background: #f3f5ff;
          padding: 25px;
          border-radius: 12px;
          display: flex;
          gap: 20px;
          margin-bottom: 25px;
        }

        .comment-avatar img {
          width: 55px;
          height: 55px;
          border-radius: 50%;
          object-fit: cover;
        }

        .comment-content {
          flex: 1;
        }

        .comment-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }

        .comment-date {
          font-size: 13px;
          color: #666;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .reply-btn {
          font-size: 14px;
          color: #4f46e5;
          cursor: pointer;
          font-weight: 500;
        }

        .comment-name {
          font-size: 16px;
          font-weight: 600;
          color: #050734;
          margin-bottom: 6px;
        }

        .comment-text {
          font-size: 15px;
          line-height: 1.7;
          color: #333;
        }

        /* REPLY FORM */
        .reply-section {
          margin-top: 80px;
        }

        .reply-title {
          font-size: 28px;
          font-weight: 600;
          color: #050734;
          margin-bottom: 30px;
        }

        .reply-box {
          background: #f3f5ff;
          padding: 30px;
          border-radius: 12px;
        }

        .reply-box h4 {
          margin-bottom: 20px;
          font-size: 18px;
          color: #050734;
        }

        .reply-form {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }

        .reply-form input,
        .reply-form textarea {
          width: 100%;
          padding: 14px 16px;
          border-radius: 8px;
          border: none;
          outline: none;
          font-family: inherit;
        }

        .reply-form textarea {
          grid-column: span 2;
          resize: none;
          height: 130px;
        }

        .reply-btn-submit {
          grid-column: span 2;
          background: linear-gradient(90deg, #3b1dbb, #6c63ff);
          color: white;
          border: none;
          padding: 14px;
          font-size: 16px;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 500;
        }

        @media (max-width: 768px) {
          .reply-form {
            grid-template-columns: 1fr;
          }

          .reply-form textarea,
          .reply-btn-submit {
            grid-column: span 1;
          }
        }

        @keyframes rotate360 {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
   
    <Sub />
    </>
  );
}