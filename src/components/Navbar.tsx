import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="flex items-center justify-center p-5 backdrop-blur bg-white/5 sticky top-0 z-50">

      <h1 className="text-green-400 font-bold text-xl mr-8">
        Kaltrix
      </h1>

      <div className="flex space-x-6">
        <Link to="/">Home</Link>
        <Link to="/services">Services</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>

    </div>
  );
}