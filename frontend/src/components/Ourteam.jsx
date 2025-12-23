import React, { useState, useEffect } from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";

export default function OurTeamSection() {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // FETCH TEAM DATA
  useEffect(() => {
    let cancelled = false;

    fetch("http://localhost:5000/api/team")
      .then((res) => {
        if (!res.ok) throw new Error(`Server responded ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;

        const payload = Array.isArray(data) ? data : data?.team ?? [];

        // 👉 SHOW ONLY FIRST 3 CARDS
        setTeam(payload.slice(0, 3));
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err.message || "Failed to load team");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) return <p style={{ textAlign: "center" }}>Loading team...</p>;
  if (error) return <p style={{ textAlign: "center", color: "red" }}>{error}</p>;

  return (
    <div className="team-section">

      <style>{`
        .team-section {
          background: #f4f3ff;
          background: url("src/assets/images/service-bg1.jpg");
          padding: 100px 6%;
          text-align: center;
          font-family: "Poppins", sans-serif;
        }

        .team-badge {
          display: inline-block;
          padding: 8px 20px;
          background: #ece8ff;
          color: #5a2edd;
          font-weight: 600;
          border-radius: 5px;
          margin-bottom: 18px;
        }

        .team-title {
          font-size: 42px;
          font-weight: 700;
          margin-bottom: 55px;
          color: #0c1141;
        }

        .team-grid {
          display: flex;
          justify-content: center;
          gap: 20px;
          flex-wrap: wrap;
        }

        .team-card {
          position: relative;
          width: 380px;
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

        .team-card:hover img {
          transform: scale(1.05);
        }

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

        .team-card:hover .team-social {
          opacity: 1;
          visibility: visible;
        }

        .team-social div {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: white;
          box-shadow: 0 4px 10px rgba(0,0,0,0.08);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: 0.3s;
        }

        .team-social div:hover {
          background: #5a2edd;
          color: white;
        }

        .team-info-wrapper {
          width: 80%;
          margin-top: -65px;
          margin-left: 40px;
        }

        .team-info-box {
          background: white;
          padding: 22px;
          border-radius: 20px;
          margin-left: auto;
          margin-right: auto;
          box-shadow: 0 6px 18px rgba(0,0,0,0.06);
          text-align: left;
          position: relative;
        }

        .team-info-name {
          font-size: 20px;
          font-weight: 700;
          margin-bottom: 6px;
          color: #0c1141;
        }

        .team-info-role {
          color: #697598;
          font-size: 15px;
        }

        .share-icon {
          width: 42px;
          height: 42px;
          background: #5a2edd;
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          position: absolute;
          right: 18px;
          top: 30px;
          font-size: 18px;
          cursor: pointer;
          transition: 0.3s ease;
        }

        .share-icon:hover {
          background: #4017c8;
        }

      `}</style>

      <div className="team-badge">👥 OUR BEST TEAM</div>
      <h2 className="team-title">Meet Our Expert Team</h2>

      <div className="team-grid">
        {team.map((member) => (
          <div key={member._id} className="team-member">
            <div className="team-card">
              <img
                src={
                  member.image
                    ? `http://localhost:5000${member.image}`
                    : "src/assets/images/placeholder.png"
                }
                alt={member.name}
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

                <div className="team-info-name">{member.name}</div>
                <div className="team-info-role">{member.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
