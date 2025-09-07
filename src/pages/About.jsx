// src/pages/About.js
import React from 'react';

import aboutImage from '../assets/hotel_5.jpg'; // تأكد من وضع صورة في assets/about.jpg
import Footer from './Footer';

const About = () => {
  return (
    <section className="py-16 px-6 bg-white mt-[150px]">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* الصورة */}
        <div>
          <img
            src={aboutImage}
            alt="About Us - Luxury Stays"
            className="w-full h-auto rounded-2xl shadow-lg object-cover"
          />
        </div>

        {/* النص */}
        <div className="space-y-6">
          <h2 className="text-4xl font-bold text-[#e89755]">About Us</h2>
          <p className="text-gray-600 text-lg">
            We are a modern hotel booking platform dedicated to helping travelers find their perfect stay with ease, comfort, and exclusive deals.
          </p>
          <p className="text-gray-600">
            Founded with a passion for travel and hospitality, we partner with top-rated hotels worldwide to offer you a seamless booking experience — from dream vacations to business trips.
          </p>

          <div className="space-y-4 mt-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800">Our Mission</h3>
              <p className="text-gray-600">To make luxury and comfort accessible to every traveler, wherever they go.</p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800">Our Vision</h3>
              <p className="text-gray-600">To become the most trusted and user-friendly hotel booking platform globally.</p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800">Why Choose Us?</h3>
              <ul className="text-gray-600 list-disc list-inside space-y-1 mt-1">
                <li>Verified hotels with real guest reviews</li>
                <li>Best price guarantee</li>
                <li>24/7 customer support</li>
                <li>Easy booking and flexible cancellations</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <Footer/>
    </section>
  );
};

export default About;