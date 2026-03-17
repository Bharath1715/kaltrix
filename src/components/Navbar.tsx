import { Link } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/10 backdrop-blur-sm border-b border-white/10">
      <nav className="mx-auto flex max-w-6xl items-center justify-between p-4 sm:px-6">
        <Link to="/" className="text-2xl font-bold text-green-400">
          Kaltrix
        </Link>

        <button
          type="button"
          className="sm:hidden rounded-md p-2 text-white/80 hover:text-white focus:outline-none focus:ring-2 focus:ring-green-400"
          onClick={() => setIsOpen((p) => !p)}
          aria-expanded={isOpen}
          aria-label="Toggle menu"
        >
          {isOpen ? "✕" : "☰"}
        </button>

        <div className={`hidden sm:flex items-center gap-6 text-white`}> 
          <Link to="/" className="hover:text-green-300">Home</Link>
          <Link to="/services" className="hover:text-green-300">Services</Link>
          <Link to="/about" className="hover:text-green-300">About</Link>
          <Link to="/contact" className="hover:text-green-300">Contact</Link>
        </div>
      </nav>

      {isOpen && (
        <div className="sm:hidden border-t border-white/10 bg-black/20">
          <div className="flex flex-col gap-2 px-4 py-3 text-white">
            <Link to="/" onClick={() => setIsOpen(false)} className="p-2 rounded hover:bg-white/10">Home</Link>
            <Link to="/services" onClick={() => setIsOpen(false)} className="p-2 rounded hover:bg-white/10">Services</Link>
            <Link to="/about" onClick={() => setIsOpen(false)} className="p-2 rounded hover:bg-white/10">About</Link>
            <Link to="/contact" onClick={() => setIsOpen(false)} className="p-2 rounded hover:bg-white/10">Contact</Link>
          </div>
        </div>
      )}
    </header>
  );
}
