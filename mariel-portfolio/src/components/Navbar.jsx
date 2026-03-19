import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="bg-pink-500 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-white text-3xl font-bold">Mariel Estigoy</div>
        <div className="flex gap-6">
          <Link to="/" className="text-white font-semibold text-lg hover:text-pink-200 transition-colors">Home</Link>
          <Link to="/skills" className="text-white font-semibold text-lg hover:text-pink-200 transition-colors">Skills</Link>
          <Link to="/projects" className="text-white font-semibold text-lg hover:text-pink-200 transition-colors">Projects</Link>
          <Link to="/reflection" className="text-white font-semibold text-lg hover:text-pink-200 transition-colors">Reflection</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
