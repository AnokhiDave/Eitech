import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";

function Hero() {
  return (
    <div
      style={{
        backgroundImage: "url('src/assets/Images/Hero/hero-bg1.png')",   // 🌟 MAIN BACKGROUND
        backgroundSize: "cover",
        backgroundPosition: "center",
        padding: "100px 0",
        color: "#fff",
        position: "relative",
        overflow: "hidden",
        top: -113,
        zIndex: -1,
      }}
    >
      {/* ----------- DECORATION ELEMENTS (6 IMAGES) ----------- */}

      {/* Top-Left Bubble */}
      <img
        src="src/assets/Images/Elements/elements5.png"
        alt=""
        style={{
          position: "absolute",
          top: "110px",
          width: "14%",
          opacity: 0.7,
        }}
      />

      {/* Big Left Bubble */}
      <img
        src="src/assets/Images/Elements/elements2.png"
        alt=""
        style={{
          position: "absolute",
          top: "550px",
          left: "725px",
          width: "20%",
          zIndex: 2,
          animation: "floatX 2s ease-in-out infinite",

        }}
      />

      {/* Right Blue Shape */}
      <img
        src="src/assets/Images/Elements/elements3.png"
        alt=""
        style={{
          position: "absolute",
          top: "422px",
          right: "75px",
          width: "15%",
          zIndex: 3,
          animation: "float 2s ease-in-out infinite",
        }}
      />

      {/* Small Star */}
      <img
        src="src/assets/Images/Elements/elements4.png"
        alt=""
        style={{
          position: "absolute",
          top: "-10px",
          right: "-20px",
          width: "75%",
        }}
      />

      {/* Bottom White Line Shape */}
      <img
        src="src/assets/Images/Elements/elements6.png"
        alt=""
        style={{
          position: "absolute",
          bottom: "0px",
          left: "50px",
          width: "300px",
          opacity: 0.5,
        }}
      />

      {/* Floating Globe Element */}
      <img
        src="src/assets/Images/Elements/elements1.png"
        alt=""
        style={{
          position: "absolute",
          top: "140px",
          left: "50%",
          width: "180px",
          animation: "rotate360 25s linear infinite",

        }}
      />

      {/* ----------- HERO CONTENT CONTAINER ----------- */}

      <Container>
        <Row className="align-items-center">
          {/* LEFT TEXT SECTION */}
          <Col lg={6} md={6}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                background: "rgba(255,255,255,0.15)",
                padding: "8px 15px",
                borderRadius: "30px",
                fontSize: "14px",
                marginBottom: "20px",
              }}
            >
              <span>🚀</span>
              <span>CREATE YOUR DREAM PROJECT WITH US</span>
            </div>

            <h1
              style={{
                fontSize: "52px",
                fontWeight: "800",
                lineHeight: "1.2",
              }}
            >
              Advanced IT Solutions <br />
              For Modern Businesses
            </h1>

            <p
              style={{
                fontSize: "18px",
                marginTop: "20px",
                maxWidth: "450px",
                opacity: 0.9,
              }}
            >
              We specialize in providing innovative scalable IT solutions tailored
              to meet the unique needs of your business.
            </p>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "20px",
                marginTop: "30px",
              }}
            >
              <Button
                style={{
                  background: "#fff",
                  color: "#4e2ae4",
                  padding: "12px 25px",
                  borderRadius: "30px",
                  fontWeight: "600",
                  border: "none",
                }}
              >
                Explore Our Solutions →
              </Button>

              <Button
                style={{
                  background: "transparent",
                  border: "2px solid #fff",
                  padding: "12px 25px",
                  borderRadius: "30px",
                  color: "#fff",
                  fontWeight: "600",
                }}
              >
                ▶ Play Video
              </Button>
            </div>
          </Col>

          {/* RIGHT HERO IMAGES */}
          <Col lg={6} md={6} style={{ position: "relative" }}>
            
            {/* Purple Circle Background */}
            <img
              src="src/assets/Images/Hero/img-bg1.png"
              alt=""
              style={{
                position: "absolute",
                right: "52px",
                top: "155px",
                width: "520px",
                zIndex: 1,
              }}
            />

            {/* Main Girl Image */}
            <img
              src="src/assets/Images/Hero/hero-img1.png"
              alt="Hero Girl"
              style={{
                top: "92px",
                position: "relative",
                width: "100%",
                maxWidth: "420px",
                zIndex: 1,
              }}
            />
          </Col>
        </Row>
      </Container>

      {/* FLOAT ANIMATION */}
<style>
  {`
    @keyframes float {
      0% { transform: translateY(0px); }
      50% { transform: translateY(-12px); }
      100% { transform: translateY(0px); }
    }

    @keyframes floatX {
      0% { transform: translateX(0px); }
      50% { transform: translateX(20px); }
      100% { transform: translateX(0px); }
    }

    @keyframes rotate360 {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `}
</style>

    </div>
  );
}

export default Hero;
