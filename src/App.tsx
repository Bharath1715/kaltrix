import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import CyberBackground from "./components/CyberBackground";

import Home from "./pages/Home";
import Services from "./pages/Services";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Success from "./pages/Success";


export default function App() {
  return (
    <Router>
      <CyberBackground />
      <Navbar />
<a
  href="https://wa.me/917305890836"
  target="_blank"
  className="fixed bottom-6 right-6 bg-green-500 p-4 rounded-full shadow-lg z-50"
>
  💬
</a>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/success" element={<Success />} />
      </Routes>
    </Router>
  );
}