import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./src/Config/db.js";
import Router from "./src/Route/UserRoute.js";
import contactRoute from "./src/Route/contactRoutes.js";
import SubscribeRoute from "./src/Route/SubscribeRoute.js";
import TeamRoute from "./src/Route/TeamRoute.js";
import TestimonialRoute from "./src/Route/TestimonialRoute.js";
import AboutRoute from "./src/Route/AboutRoute.js";
import SolutionRoute from "./src/Route/SolutionRoute.js";
import CaseRoute from "./src/Route/CaseRoute.js";
import BlogRoute from "./src/Route/BlogRoute.js";
import CommentRoute from "./src/Route/CommentRoute.js";
import workarearoutes from "./src/Route/workArea.routes.js" ;
import errorPageRoutes from "./src/Route/errorPage.routes.js";
import cyberRoute from "./src/Route/cyberRoute.js";
import serviceRoutes from "./src/Route/serviceRoutes.js";
import FAQRoute from "./src/Route/faqRoutes.js";

dotenv.config();

// Initialize App
const app = express();

// Middlewares
app.use(express.json());
app.use(cors());

// Connect Database
connectDB();

// Images
app.use("/Uploads", express.static("Uploads"));

// Routes
app.use("/api/user", Router);
app.use("/api/contact", contactRoute);
app.use("/api/subscribe", SubscribeRoute);
app.use("/api/team", TeamRoute);
app.use("/api/testimonials", TestimonialRoute);
app.use("/api/about", AboutRoute);
app.use("/api/solutions", SolutionRoute);
app.use("/api/cases", CaseRoute);
app.use("/api/blogs", BlogRoute);
app.use("/api/comments", CommentRoute);
app.use("/api/workarea", workarearoutes);
app.use("/api",errorPageRoutes);
app.use("/api",cyberRoute);
app.use("/api/services", serviceRoutes)
app.use("/api/faqs", FAQRoute);

// Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🛫 🧸 🛬 🥂 🧿 🤡 😎 👽 👻 Server running on PORT ${PORT}`));
