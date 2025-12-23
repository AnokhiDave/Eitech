import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home.jsx";
import Error404 from "./pages/404.jsx";
import MyNavbar from "./components/Navbar";
import Footer from "./components/Footer";
import FAQs from "./pages/Faqs.jsx";
import ContactUs from "./pages/Contactus.jsx";
import Testimonials from "./pages/Testimonials.jsx";
import OurTeam from "./pages/Ourteam.jsx";
import AboutUs from "./pages/Aboutus.jsx";
import Case from "./pages/Case.jsx";
import CaseDetails from "./pages/CaseDetails.jsx";
import Blogs from "./pages/Blogs.jsx"
import BlogDetails from "./pages/BlogDetails.jsx"
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Cyber from "./pages/Cyber.jsx";
import Service from "./pages/Service.jsx";

function App() {
  return (
    <>
      <MyNavbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/404" element={<Error404 />} />
        <Route path="/faqs" element={<FAQs />} />
        <Route path="/Contactus" element={<ContactUs />} />
        <Route path="/Testimonials" element={<Testimonials />} />
        <Route path="/Ourteam" element={<OurTeam />} />
        <Route path="/Aboutus" element={<AboutUs />} />
        <Route path="/Case" element={<Case />} />
        <Route path="/CaseDetails/:id" element={<CaseDetails />} />
        <Route path="/Blogs" element={<Blogs />} />
        <Route path="/BlogDetails/:id" element={<BlogDetails />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Register" element={<Register />} />
        <Route path="/Service" element={<Service />} />
        <Route path="/cyber/:slug" element={<Cyber />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;