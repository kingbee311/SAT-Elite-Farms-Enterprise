import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-emerald-700 text-gray-100 py-6 md:py-8 px-4 md:px-6 mt-8 rounded">
      <div className=" max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="text-gray-100">
          <h2 className="text-xl font-bold mb-2">SAT Elite Farms</h2>
          <p>
            Promoting sustainable agriculture through innovation, quality and
            trusted partnership
          </p>
        </div>
        <div className="text-gray-100">
          <h3 className="text-lg font-semibold mb-2">Quick Links</h3>
          <ul>
            <li>
              <Link to="/" className=" hover:text-orange-200 transition">
                Home
              </Link>
            </li>
            <li>
              <Link
                to="https://mail.google.com/mail/?view=cm&fs=1&to=satelitefarms@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-yellow-300 transition"
              >
                Contact
              </Link>
            </li>
            <li>
              <Link to="/shop" className=" hover:text-orange-200 transition">
                Shop
              </Link>
            </li>
            <li>
              <Link to="/partners" className=" hover:text-orange-200 transition">
                Become a partner
              </Link>
            </li>
          </ul>
        </div>
        <div className="text-gray-100">
          <h3 className="text-lg font-semibold mb-2">Contact Us</h3>
          <p className="text-sm">Std-Gwari Road Minna, Niger, Nigeria</p>
          <p className="text-sm">+234 803 283 7585, +234 913 229 6932</p>
          <p>mail: satelitefarms@gmail.com</p>
        </div>
      </div>
      <div className="border-t border-emerald-500 mt-8 text-center text-gray-300">
        <p>
          &copy; {new Date().getFullYear()} SAT Elite Farms Enterprise - All
          rights reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;
