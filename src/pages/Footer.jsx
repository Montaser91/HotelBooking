import React from 'react';
import { FaFacebook,FaTwitter,FaInstagram ,FaLinkedin} 
from "react-icons/fa";

const Footer = () => {
  return (
    <footer className=" bg-blue-700 text-gray-300 py-12 my-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Logo & Tagline */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">WanderStay</h2>
            <p className="mb-4 leading-relaxed">
              Your journey begins with comfort and ends with memories.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-white hover:bg-orange-300  transition duration-300"
              >
                <FaFacebook />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-white hover:bg-orange-300  transition duration-300"
              >
               <FaTwitter />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-white hover:bg-orange-300  transition duration-300"
              >
                <FaInstagram />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-white hover:bg-orange-300 transition duration-300"
              >
                <FaLinkedin />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 pb-2 border-b-2 border-blue-400 inline-block">
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li><a href="/" className="hover:text-blue-400 transition duration-300">Home</a></li>
              <li><a href="/hotels" className="hover:text-blue-400 transition duration-300">Hotels</a></li>
              <li><a href="/offers" className="hover:text-blue-400 transition duration-300">Special Offers</a></li>
              <li><a href="/testimonials" className="hover:text-blue-400 transition duration-300">Testimonials</a></li>
              <li><a href="/contact" className="hover:text-blue-400 transition duration-300">Contact Us</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 pb-2 border-b-2 border-blue-400 inline-block">
              Contact Us
            </h3>
            <div className="space-y-3">
              <p className="flex items-start">
                <i className="fas fa-map-marker-alt mt-1 mr-3 text-blue-400"></i>
                <span>123 Travel Street, Tourism City, TC 98765</span>
              </p>
              <p className="flex items-center">
                <i className="fas fa-phone mr-3 text-blue-400"></i>
                <span>(+20) 1159389065</span>
              </p>
              <p className="flex items-center">
                <i className="fas fa-envelope mr-3 text-blue-400"></i>
                <span>programmermontaser@gmail.com.com</span>
              </p>
            </div>
          </div>

        </div>

        {/* Copyright Bar */}
        <div className="mt-12 pt-6 border-t border-orange-400 text-center text-white text-sm">
          &copy; {new Date().getFullYear()} Montaser. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;