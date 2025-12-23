import React, { useState, useEffect } from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";
import Sub from "../components/Sub";
import Solution from "../components/Solutions";
import About from "../components/About";

export default function OurTeam() {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  // Fetch team data
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetch("http://localhost:5000/api/team")
      .then((res) => {
        if (!res.ok) throw new Error(`Server responded ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        // Defensive: accept either array or { team: [...] } shape
        const payload = Array.isArray(data) ? data : data?.team ?? [];
        setTeam(payload);
      })
      .catch((err) => {
        if (cancelled) return;
        console.error("Fetch team error:", err);
        setError(err.message || "Failed to fetch team");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // ensure totalPages >= 1 so pagination logic is stable
  const totalPages = Math.max(1, Math.ceil((team?.length ?? 0) / itemsPerPage));

  // If the team shrinks (or load finishes) and currentPage becomes out of range,
  // adjust it back into range.
  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    // if team has items and currentPage is less than 1, fix it
    if (currentPage < 1) setCurrentPage(1);
  }, [team, totalPages, currentPage]);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentTeam = (team || []).slice(indexOfFirstItem, indexOfLastItem);

  const goToPage = (pageNum) => {
    // clamp pageNum between 1 and totalPages
    const page = Math.max(1, Math.min(totalPages, pageNum));
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <div className="team-page">
        {/* HEADER */}
        <div className="testimonials-header">
          <h1>Our Team</h1>
          <p>Home › Our Team</p>

          <img src="src/assets/images/Elements/elements16.png" className="decor-hand" alt="decor" />
          <img src="src/assets/images/Elements/elements1.png" className="decor-globe" alt="decor" />
          <img src="src/assets/images/Elements/elements4.png" className="decor-star" alt="decor" />
          <img src="src/assets/images/Elements/elements5.png" className="decor-light" alt="decor" />
        </div>

        {/* MAIN CONTENT */}
        <div style={{ padding: "40px 20px" }}>
          {loading ? (
            <div className="center">Loading team...</div>
          ) : error ? (
            <div className="center error">Error: {error}</div>
          ) : team.length === 0 ? (
            <div className="center">No team members found.</div>
          ) : (
            <>
              {/* TEAM GRID */}
              <div className="team-grid">
                {currentTeam.map((member) => (
                  <div key={member._id ?? member.id ?? member.name} className="team-member">
                    <div className="team-card">
                      <img
                        src={member.image ? `http://localhost:5000${member.image}` : "src/assets/images/placeholder.png"}
                        alt={member.name || "Team member"}
                      />

                      <div className="team-social">
                        <div><i className="fab fa-facebook-f" /></div>
                        <div><i className="fab fa-instagram" /></div>
                        <div><i className="fab fa-twitter" /></div>
                        <div><i className="fab fa-linkedin-in" /></div>
                      </div>
                    </div>

                    <div className="team-info-wrapper">
                      <div className="team-info-box">
                        <div className="share-icon">
                          <i className="fas fa-share-alt" />
                        </div>

                        <div className="team-info-name">{member.name ?? "Unnamed"}</div>
                        <div className="team-info-role">{member.role ?? "Role not set"}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* PAGINATION - only show if there is more than one page */}
              {totalPages > 1 && (
                <div className="pagination-wrapper" role="navigation" aria-label="Team pagination">
                  <button
                    type="button"
                    className="page-btn"
                    disabled={currentPage === 1}
                    onClick={() => goToPage(currentPage - 1)}
                    aria-label="Previous page"
                  >
                    {"<"}
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => {
                    const pageNum = i + 1;
                    return (
                      <button
                        key={pageNum}
                        className={`page-number ${currentPage === pageNum ? "active" : ""}`}
                        onClick={() => goToPage(pageNum)}
                        aria-current={currentPage === pageNum ? "page" : undefined}
                      >
                        {pageNum}
                      </button>
                    );
                  })}

                  <button
                    className="page-btn"
                    disabled={currentPage === totalPages}
                    onClick={() => goToPage(currentPage + 1)}
                    aria-label="Next page"
                  >
                    {">"}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <br /><br />

      {/* Inline CSS (kept your original styling mostly) */}
      <style>{`
        .team-page { font-family: Poppins, sans-serif; padding-bottom: 0px; }
        .testimonials-header {
          position: relative;
          background-image: url('src/assets/images/404-bg.png');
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
        .testimonials-header h1 { font-size: 36px; font-weight: 600; }
        .testimonials-header p { margin-top: 8px; opacity: 0.9; }

        /* DECOR */
        .decor-hand, .decor-globe, .decor-star, .decor-light {
          position: absolute;
          z-index: 1;
        }
        .decor-hand { top: 35%; right: 0; width: 200px; z-index: 2; }
        .decor-globe { top: 255px; right: 140px; width: 200px; z-index: 2; animation: rotate360 25s linear infinite; }
        .decor-star { top: 64px; right: 0; width: 50%; }
        .decor-light { top: 170px; left: 0; width: 230px; }
        @keyframes rotate360 { 0% { transform: rotate(0deg);} 100% { transform: rotate(360deg);} }

        .center { text-align: center; padding: 40px 0; color: #333; }
        .center.error { color: #a00; }

        .team-grid {
          display: flex;
          justify-content: center;
          gap: 20px;
          flex-wrap: wrap;
          margin-top: -40px;
        }
        .team-card {
          position: relative;
          width: 405px;
          background: white;
          border-radius: 22px;
          padding: 20px;
          overflow: hidden;
          transition: 0.3s ease;
        }
        .team-card img {
          width: 100%;
          height: 360px;
          object-fit: cover;
          border-radius: 18px;
          transition: 0.4s ease;
        }
        .team-card:hover img { transform: scale(1.05); }

        .team-social {
          position: absolute;
          top: 50%;
          right: 25px;
          transform: translateY(-50%);
          display: flex;
          flex-direction: column;
          gap: 12px;
          opacity: 0;
          visibility: hidden;
          transition: 0.35s ease;
        }
        .team-card:hover .team-social { opacity: 1; visibility: visible; }
        .team-social div {
          width: 38px; height: 38px; border-radius: 50%; background: white;
          box-shadow: 0 4px 10px rgba(0,0,0,0.08);
          display: flex; align-items: center; justify-content: center; cursor: pointer; transition: 0.3s;
        }
        .team-social div:hover { background: #5a2edd; color: white; }

        .team-info-wrapper { width: 80%; margin-top: -65px; margin-left: 40px; }
        .team-info-box {
          background: white; padding: 22px; border-radius: 20px; margin-left: auto; margin-right: auto;
          box-shadow: 0 6px 18px rgba(0,0,0,0.06); text-align: left; position: relative;
        }
        .team-info-name { font-size: 20px; font-weight: 700; margin-bottom: 6px; color: #0c1141; }
        .team-info-role { color: #37385C; font-size: 16px; }
        .share-icon {
          width: 42px; height: 42px; background: #5a2edd; color: white; border-radius: 50%;
          display: flex; align-items: center; justify-content: center; position: absolute; right: 18px; top: 30px; font-size: 18px;
        }

        .pagination-wrapper { display: flex; justify-content: center; align-items: center; margin-top: 60px; gap: 10px; }
        .page-btn, .page-number {
          border: none; padding: 10px 16px; border-radius: 10px; background: #f4f6ff; font-size: 16px; font-weight: 700;
          color: #2d2c47; cursor: pointer; transition: all 0.3s ease;
        }
        .page-btn[disabled], .page-number[disabled] { opacity: 0.5; cursor: not-allowed; }
        .page-btn:hover, .page-number:hover { background: #5838e9; color: white; }
        .page-number.active { background: #5838e9; color: white; box-shadow: 0 4px 10px rgba(90, 64, 255, 0.3); }

        @media (max-width: 768px) {
          .team-info-wrapper { width: 100%; margin-left: 0; }
          .team-card { width: 100%; }
        }
      `}</style>

      <About />
      <Solution />
      <Sub />
    </>
  );
}
