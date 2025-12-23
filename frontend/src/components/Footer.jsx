import { Container, Row, Col } from "react-bootstrap";

const Footer = () => {
  return (
    <>
      {/* INLINE CSS */}
      <style>{`
        .footer-section {
          background: #ffffff;
          padding: 80px 0 40px;
          border-top: 1px solid #e5e5e5;
        }

        .footer-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 20px;
        }

        .footer-description {
          font-size: 18px;
          line-height: 1.7;
          color: #050734;
          max-width: 300px;
        }

        img, svg {
        vertical-align: middle;
        width: 50%;
        }

        .footer-title {
          font-size: 22px;
          font-weight: 700;
          margin-bottom: 20px;
          color: #000;
        }

        .footer-links a {
          display: block;
          color: #333;
          font-size: 16px;
          margin-bottom: 12px;
          text-decoration: none;
        }

        .footer-links a:hover {
          color: #5c2bd9;
        }

        .social-icons {
          margin-top: 20px;
          display: flex;
          gap: 15px;
          color: #050734;
        }

        .social-icons i {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: #f2f2f2;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          cursor: pointer;
          transition: .3s;
        }

        .social-icons i:hover {
          background: #5c2bd9;
          color: #fff;
        }

        .footer-contact div {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 15px;
          font-size: 16px;
          color: #333;
        }

        .row{
        --bs-gutter-x: 5.5rem;
        }
        
        .footer-bottom {
          text-align: center;
          padding-top: 20px;
          margin-top: 40px;
          border-top: 1px solid #ddd;
          font-size: 16px;
        }
      `}</style>

      {/* BOOTSTRAP ICONS CDN */}
      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css"
      />

      {/* FOOTER */}
      <footer className="footer-section">
        <Container>
          <Row>
            {/* LOGO SECTION */}
            <Col md={3}>
              <div className="footer-logo">
                <img
                  src="/images/footerlogo.png"
                  alt="logo"
                  width="50"
                />
              </div>

              <p className="footer-description">
                We provide expert best services technology to meet your unique
                needs. Whether you're looking.
              </p>

              <div className="social-icons">
                <i className="bi bi-facebook"></i>
                <i className="bi bi-linkedin"></i>
                <i className="bi bi-instagram"></i>
                <i className="bi bi-youtube"></i>
              </div>
            </Col>

            {/* QUICK LINKS */}
            <Col md={3}>
              <h4 className="footer-title">Quick Links</h4>
              <div className="footer-links">
                <a href="#">About Us</a>
                <a href="#">IT Solution</a>
                <a href="#">Our Blog</a>
                <a href="#">Pricing Plan</a>
                <a href="#">Contact Us</a>
              </div>
            </Col>

            {/* OUR SERVICES */}
            <Col md={3}>
              <h4 className="footer-title">Our Services</h4>
              <div className="footer-links">
                <a href="#">Cyber Security Solution</a>
                <a href="#">Scalable Cloud Solutions</a>
                <a href="#">Data Protection Services</a>
                <a href="#">Optimization Management</a>
                <a href="#">Software Development</a>
              </div>
            </Col>

            {/* CONTACT US */}
            <Col md={3}>
              <h4 className="footer-title">Contact Us</h4>
              <div className="footer-contact">
                <div>
                  <i className="bi bi-telephone"></i> +1 123 456 7890
                </div>
                <div>
                  <i className="bi bi-geo-alt"></i> 421 Allen, Mexico 4233
                </div>
                <div>
                  <i className="bi bi-envelope"></i> eitechsolution@com
                </div>
                <div>
                  <i className="bi bi-globe"></i> eitechsolution.com
                </div>
              </div>
            </Col>
          </Row>

          <div className="footer-bottom">
            © Copyright 2024 - Eitech. All Right Reserved
          </div>
        </Container>
      </footer>
    </>
  );
};

export default Footer;
