import React, { useState } from 'react';
import hotel_2 from "../../src/assets/hotel_3.jpg";
import { UserButton } from '@clerk/clerk-react';

const Hero = () => {
  const [guests, setGuests] = useState(1);
  const [rooms, setRooms] = useState(1);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [destination, setDestination] = useState("");

  const cities = [
    "Istanbul",
    "New York",
    "Oslo",
    "London",
    "Beirut",
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ destination, checkIn, checkOut, guests, rooms });
    // Handle search logic here
  };

  return (
    <div
      className='relative sm:h-[120%] my-5 pt-[250px] flex flex-col items-center justify-center p-10 text-white bg-no-repeat bg-cover bg-center h-screen'
      style={{ backgroundImage: `url(${hotel_2})` }}
    >
      <div className="absolute inset-0 bg-black opacity-60"></div>

      <div className="relative z-10">
        <div className='text-center mb-6'>
          <h2 className='text-[#e89755] text-2xl mb-3 font-bold'>Find Your Perfect Stay, Anywhere</h2>
          <p className='lg:text-2xl text-sm '>Discover top-rated hotels and exclusive deals around the world. Book with ease and start your journey today.</p>
          <button className='mt-4 px-6 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition'>Book Now</button>
        </div>

        <section className="bg-white p-6 max-w-xl mx-auto rounded-2xl shadow-lg">
          <h2 className="text-xl font-bold mb-4 text-gray-800">Book Your Stay</h2>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="destination" className="block text-sm font-medium text-gray-700">Destination</label>
              <input
                list="destination"
                type="text"
                name="destination"
                placeholder="e.g., Istanbul, Paris..."
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="mt-1 w-full px-4 py-1 border text-gray-700 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <datalist id="destination">
                {cities?.map((city, index) => {
                  <option value={city} key={index} />
})}
              </datalist>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="checkin" className="block text-sm font-medium text-gray-700">Check-in</label>
                <input
                  type="date"
                  id="checkin"
                  name="checkin"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="mt-1 w-full px-4 py-1 text-gray-700 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label htmlFor="checkout" className="block text-sm font-medium text-gray-700">Check-out</label>
                <input
                  type="date"
                  id="checkout"
                  name="checkout"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="mt-1 w-full px-4 py-1 text-gray-700 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="guests" className="block text-sm font-medium text-gray-700">Guests</label>
                <input
                  type="number"
                  id="guests"
                  name="guests"
                  min="1"
                  max="10"
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="mt-1 text-gray-700 w-full px-4 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label htmlFor="rooms" className="block text-sm font-medium text-gray-700">Rooms</label>
                <input
                  type="number"
                  id="rooms"
                  name="rooms"
                  min="1"
                  max="5"
                  value={rooms}
                  onChange={(e) => setRooms(Number(e.target.value))}
                  className="mt-1 w-full px-4 py-1 border text-gray-700 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className='text-center'>
              <button
                type="submit"
                className='mt-3 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition'
              >
                Search Hotels
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
};

export default Hero;