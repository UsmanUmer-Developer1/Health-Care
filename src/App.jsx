import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Navber from "./components/Navber";
import Home from "./components/pages/Home";
import Gallery from "./components/pages/Gallery";
import Footer from "./components/Footer";
import About from "./components/pages/About";
import Contact from "./components/pages/Contact";
import "./App.css";

function App() {
  return (
    <Router>
      <Navber />

      <Routes>
        {/* Home Page */}
        <Route path="/" element={<Home />} />

        {/* Gallery Page */}
        <Route path="/gallery" element={<Gallery />} />

        {/* About Page */}
        <Route path="/about" element={<About />}/>

        {/* Contact Page */}
        <Route path="/contact" element={<Contact/>}/>
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
