import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-emerald-700 text-white shadow-lg sticky top-0 z-50 rounded">
      <div className=" mx-auto flex justify-between items-center px-3 py-4">
        {/* Logo / Brand */}
        <div className="flex justify-center items-center">
          <img src="SATlogo.png" className=" size-8 w-19 " />
          <h1 className="text-lg font-bold tracking-wide">SAT ELITE FARMS</h1>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-6">
          <Link to="/" className="hover:text-yellow-300 transition">
            Home
          </Link>
          <Link to="/about" className="hover:text-yellow-300 transition">
            About
          </Link>
          <Link to="/shop" className="hover:text-yellow-300 transition">
            Shop
          </Link>
          <Link to="/partners" className="hover:text-yellow-300 transition">
            Become a Partner
          </Link>
          <Link to="https://mail.google.com/mail/?view=cm&fs=1&to=satelitefarms@gmail.com" target="_blank" className="hover:text-yellow-300 transition">
            Contact
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden focus:outline-none"
        >
          {menuOpen ? (
            // Close icon (X)
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            // Hamburger icon
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div
          className={`md:hidden bg-emerald-600 border-t border-emerald-500 overflow-hidden
    transform transition-all duration-300 ease-in-out
    ${menuOpen ? 'opacity-100 max-h-96' : 'opacity-0 max-h-0'}
  `}
        >
          <nav className="flex flex-col space-y-2 px-6 py-4">
            <Link
              to="/"
              className="hover:text-yellow-300 transition"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>
            <Link to="/about" className="hover:text-yellow-300 transition" onClick={() => setMenuOpen(false)}>
              About
            </Link>
            <Link
              to="/shop"
              className="hover:text-yellow-300 transition"
              onClick={() => setMenuOpen(false)}
            >
              Shop
            </Link>
            <Link
              to="/partners"
              className="hover:text-yellow-300 transition"
              onClick={() => setMenuOpen(false)}
            >
              Become a Partner
            </Link>
            <Link
              to="https://mail.google.com/mail/?view=cm&fs=1&to=satelitefarms@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-yellow-300 transition"
            >
              Contact
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
