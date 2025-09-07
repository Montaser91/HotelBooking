
import React from 'react';

import Experience_1 from '../assets/exper1.jpg';
import Experience_2 from '../assets/tour4.jpg';
import Experience_3 from '../assets/tour2.jpg';
import Experience_4 from '../assets/tour3.jpg';
import { FaStar, FaMapMarkerAlt } from 'react-icons/fa';
import Footer from './Footer';

const Experiences = [
  {
    id: 1,
    title: "Romantic Getaway",
    location: "Santorini, Greece",
    rating: 4.9,
    price: "$240",
    image: Experience_1,
    description: "A candlelit dinner on the balcony, private jacuzzi, and breathtaking sunset views — perfect for couples seeking intimacy and luxury.",
  },
  {
    id: 2,
    title: "Family Adventure",
    location: "Kyoto, Japan",
    rating: 4.7,
    price: "$180",
    image: Experience_2,
    description: "Spacious suite, kid-friendly amenities, and guided cultural tours. Make unforgettable memories with your loved ones.",
  },
  {
    id: 3,
    title: "Wellness Retreat",
    location: "Bali, Indonesia",
    rating: 4.8,
    price: "$210",
    image: Experience_3,
    description: "Daily yoga, spa treatments, and organic meals in a serene jungle setting. Recharge your mind, body, and soul.",
  },
  {
    id: 4,
    title: "City Explorer",
    location: "Paris, France",
    rating: 4.6,
    price: "$190",
    image: Experience_4,
    description: "Centrally located boutique hotel with metro access. Explore museums, cafes, and landmarks with ease.",
  },
];

const Experience = () => {
  return (
    <section className="py-16 px-6 bg-white mt-[160px]">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-bold text-[#e89755] mb-4">Unique Stays, Unforgettable Experiences</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Choose a travel experience tailored to your lifestyle. From romantic escapes to family adventures, we’ve got the perfect stay for you.
        </p>
      </div>

      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {Experiences.map((exp) => (
          <div
            key={exp.id}
            className="bg-gray-50 rounded-2xl 
            shadow-md overflow-hidden hover:shadow-xl
             transition-shadow duration-300"
          >
            <img
              src={exp.image}
              alt={exp.title}
              className="h-48 w-full object-cover"
            />

            <div className="p-5">
              <h3 className="text-lg font-medium text-[#e89755] mb-2">{exp.title}</h3>

              <div className="flex items-center text-gray-500 text-sm mb-2">
                <FaMapMarkerAlt className="mr-1" size={14} />
                <span>{exp.location}</span>
              </div>

              <div className="flex items-center text-yellow-400 mb-2">
                {Array.from({ length: Math.floor(exp.rating) }).map((_, i) => (
                  <FaStar key={i} size={14} />
        ))}
                <span className="text-sm text-gray-600 ml-1">{exp.rating}</span>
              </div>

              <p className="text-gray-600 text-sm mb-4 line-clamp-3">{exp.description}</p>

              <div className="flex justify-between items-center">
                <span className="font-bold text-[#e89755]">{exp.price}/night</span>
                <button className="bg-[#e89755] hover:bg-[#d88745] text-white px-4 py-1.5 rounded text-sm transition">
                  Book Now
                </button>
              </div>
            </div>
          </div>
))}
      </div>
      <Footer/>
    </section>
  );
};

export default Experience;