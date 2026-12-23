import { BrowserRouter, Routes, Route } from "react-router-dom";

import ScrollToTop from "./Components/ScrollToTop";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import Services from "./Pages/Services";
import Projects from "./Pages/Projects";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Team from "./Pages/Team";
import { MotionConfig } from "framer-motion";
import Footer from "./Components/Footer";


function AppRoute() {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
      <a href="#content" className="sr-only z-60 rounded bg-ink px-4 py-3 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
      <ScrollToTop />
      <Navbar />

      <div id="content" tabIndex={-1} className="scroll-mt-28">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/team" element={<Team />} />
      </Routes>
      </div>

      <Footer />
      </MotionConfig>
    </BrowserRouter>
  );
}

export default AppRoute;
