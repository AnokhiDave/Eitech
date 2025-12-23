import { Navbar, Nav, Container, NavDropdown, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const MyNavbar = () => {
  const [scrolled, setScrolled] = useState(false);

  // Detect scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* INLINE CSS */}
      <style>{`
        /* TOP BLACK BAR */
        .topbar {
          background: #1a1a1a;
          padding: 10px 25px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: white;  
          position: sticky;      /* ADD */
          top: 0;                /* ADD */
          z-index: 1200;         /* ADD to keep above navbar */
        }

        .topbar .left-logo {
          display: flex;
          align-items: center;
          font-size: 18px;
          font-weight: 600;
        }

        .topbar img {
          width: 140px;
          margin-right: 10px;
        }

        .topbar .buy-btn {
          background: #6bbf47;
          border: none;
          padding: 8px 18px;
          border-radius: 6px;
          font-weight: 600;
          color: white;
        }

        .topbar .buy-btn:hover {
          background: #5ca63f;
        }

        /* MAIN NAVBAR */
        .navbar-wrapper {
          position: sticky;
          top: 80px;
          z-index: 999;
          background: linear-gradient(90deg, #5c2bd9, #7b48e4);
          padding: 12px 0;
          border-radius:20px;
          margin: 20px 130px;
          transition: all 0.3s ease-in-out;
        }

        /* When scrolled */
        .navbar-wrapper.scrolled {
          background: #050734!important;
          border-radius: 20px;
          margin: 20px 130px;
          box-shadow: 0px 4px 12px rgba(0,0,0,0.2);
        }

        .custom-navbar {
          background: transparent !important;
        }

        .nav-links .nav-link,
        .nav-links .dropdown-toggle {
          color: white !important;
          font-size: 20px;
          margin: 0 12px;
        }

        .dropdown-menu[data-bs-popper] {
          top: 121%;
        }

        .get-started-btn {
          background: white;
          color: #3b1aa1;
          padding: 10px 22px;
          border-radius: 14px;
          font-weight: 600;
          border: none;
        }

        .get-started-btn:hover {
          background: #3b1aa1;
          color: #fff;
        }

        .me-2 {
          width: 100px;
        }

        .py-3{
          padding-top: 0px !important;
          padding-bottom: 0px !important;
        }
      `}</style>

      {/* TOP BAR */}
      <div className="topbar">
        <div className="left-logo">
          <img src="../images/logo 1.svg" alt="envato" />
        </div>

        <Nav.Link as={Link} to="/Register">
          <button className="buy-btn">Buy Now</button>
        </Nav.Link>

      </div>

      {/* NAVBAR */}
      <div className={`navbar-wrapper ${scrolled ? "scrolled" : ""}`}>
        <Navbar expand="lg" className="py-3 custom-navbar">
          <Container>

            <Navbar.Brand as={Link} to="/">
              <img
                src="../images/logo.png"
                alt="logo"
                className="me-2"
              />
            </Navbar.Brand>

            <Navbar.Toggle aria-controls="main-nav" />

            <Navbar.Collapse id="main-nav">
              <Nav className="mx-auto nav-links">

                <NavDropdown title="Home" id="home-dropdown">
                  <NavDropdown.Item as={Link} to="/">Home 1</NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/">Home 2</NavDropdown.Item>
                </NavDropdown>

                <NavDropdown title="Pages" id="pages-dropdown">
                  <NavDropdown.Item as={Link} to="/Aboutus">About</NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/Ourteam">Our Team</NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/Testimonials">Testimonials</NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/Contactus">Contact Us</NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/faqs">FAQ</NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/404">404</NavDropdown.Item>
                </NavDropdown>

                <NavDropdown title="Services" id="services-dropdown">
                  <NavDropdown.Item as={Link} to="/Service">Service List</NavDropdown.Item>
                </NavDropdown>

                <NavDropdown title="Case Study" id="case-dropdown">
                  <NavDropdown.Item as={Link} to="/Case">Case Study</NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/CaseDetails">Case Details</NavDropdown.Item>
                </NavDropdown>

                <NavDropdown title="Blogs" id="blogs-dropdown">
                  <NavDropdown.Item as={Link} to="/Blogs">Blogs</NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/BlogDetails">Blog Details</NavDropdown.Item>
                </NavDropdown>

                <Nav.Link as={Link} to="/Contactus">Contact</Nav.Link>

              </Nav>
              <Nav.Link as={Link} to="/Contactus">
                <Button className="get-started-btn">
                  Get Started Now →
                </Button>
              </Nav.Link>
             
            </Navbar.Collapse>

          </Container>
        </Navbar>
      </div>
    </>
  );
};

export default MyNavbar;