import React, { useState, useMemo } from 'react';
import allrooms_1 from "../assets/allrooms_1.jpg";
import allrooms_2 from "../assets/allrooms_2.jpg";
import allrooms_3 from "../assets/allrooms_3.jpg";
import allrooms_4 from "../assets/allrooms_4.jpg";
import allrooms_5 from "../assets/allrooms_5.jpg";
import { useNavigate } from 'react-router-dom';
import { FaLocationArrow, FaStar } from 'react-icons/fa';



const CheckBox = ({ label, selected = false, onChange }) => {
  return (
    <label className="flex gap-3 items-center cursor-pointer text-sm mt-2">
      <input
        type="checkbox"
        checked={selected}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span className="font-light select-none">{label}</span>
    </label>
  );
};


const RadioButton = ({ label, selected = false, onChange }) => {
  return (
    <label className="flex gap-3 items-center cursor-pointer text-sm mt-2">
      <input
        type="radio"
        name="sortOption"
        checked={selected}
        onChange={() => onChange(label)}
      />
      <span className="font-light select-none">{label}</span>
    </label>
  );
};

const AllHotels = () => {
  const navigate = useNavigate();

  const roomFilter = [
    "Single Room",
    "Double Room",
    "Swimming Pool",
    "Family Suite"
  ];

  const priceFilter = [
    "0 to 500",
    "500 to 1000",
    "1000 to 2000",
    "2000 to 3000",
  ];

  const sortOption = [
    "Price Low To High",
    "Price High To Low",
    "Newest"
  ];

  const [openFilter, setOpenFilter] = useState(false);
  const [selectedRoomFilters, setSelectedRoomFilters] = useState({});
  const [selectedPriceFilters, setSelectedPriceFilters] = useState({});
  const [selectedSort, setSelectedSort] = useState(sortOption[0]);

  const roomsData = [
    {
      _id: 1,
      hotel: "Alpine View Lodge",
      city: "USA",
      address: "112 Mountain Rd, Aspen, Colorado, USA",
      roomType: "King Suite",
      pricePerNight: 450,
      rating: 2,
      amenities: ["Balcony", "Sea View", "High-Speed WiFi"],
      images: allrooms_1,
      isAvailable: true,
      createdAt: "2025-04-12T09:15:00.000Z",
      updatedAt: "2025-04-12T09:15:00.000Z",
      __v: 0,
    },
    {
      _id: 2,
      hotel: "Garden Luxe Hotel",
      roomType: "Standard Twin",
      address: "45 Emirgan St, Sariyer, Istanbul, Türkiye",
      city: "Istanbul",
      pricePerNight: 280,
      amenities: ["TV", "City View", "Breakfast Included"],
      images: allrooms_2,
      rating: 4,
      isAvailable: false,
      createdAt: "2025-04-13T11:30:00.000Z",
      updatedAt: "2025-04-13T11:30:00.000Z",
      __v: 0,
    },
    {
      _id: 3,
      hotel: "UrbanStay Central",
      roomType: "Luxury Single",
      pricePerNight: 320,
      address: "210 Lexington Ave, Manhattan, New York, USA",
      city: "New York",
      amenities: ["Work Desk", "Garden Access", "Air Conditioning"],
      images: allrooms_3,
      rating: 5,
      isAvailable: true,
      createdAt: "2025-04-14T14:45:00.000Z",
      updatedAt: "2025-04-14T14:45:00.000Z",
      __v: 0,
    },
    {
      _id: 4,
      hotel: "King Suite",
      roomType: "Deluxe Family Room",
      pricePerNight: 390,
      address: "87 Lotus Lake Rd, Guilin, Guangxi, China",
      amenities: ["Mini Bar", "Mountain View", "Free Parking"],
      images: allrooms_4,
      rating: 3,
      city: "China",
      isAvailable: true,
      createdAt: "2025-06-22T09:00:00.000Z",
      updatedAt: "2025-06-22T09:00:00.000Z",
      __v: 0,
    },
    {
      _id: 5,
      hotel: "King Suite",
      roomType: "Deluxe Family Room",
      pricePerNight: 390,
      address: "88 Lotus Lake Rd, Guilin, Guangxi, China",
      amenities: ["Mini Bar", "Mountain View", "Free Parking"],
      images: allrooms_5,
      rating: 4,
      city: "China",
      isAvailable: true,
      createdAt: "2025-06-22T09:00:00.000Z",
      updatedAt: "2025-06-22T09:00:00.000Z",
      __v: 0,
    }
  ];

  // ✅ Handle filter changes
  const handleRoomFilterChange = (isChecked, label) => {
    setSelectedRoomFilters(prev => ({
      ...prev,
      [label]: isChecked
    }));
  };

  const handlePriceFilterChange = (isChecked, label) => {
    setSelectedPriceFilters(prev => ({
      ...prev,
      [label]: isChecked
    }));
  };

  const handleSortChange = (label) => {
    setSelectedSort(label);
  };

  const handleClearFilters = () => {
    setSelectedRoomFilters({});
    setSelectedPriceFilters({});
    setSelectedSort(sortOption[0]);
  };

  
  const sortedRooms = useMemo(() => {
   
    let filtered = roomsData.filter(room => {
      const roomMatch =
        Object.keys(selectedRoomFilters).length === 0 ||
        Object.entries(selectedRoomFilters).some(([filter, isSelected]) => {
          if (!isSelected) return false;
          return (
            room.roomType.toLowerCase().includes(filter.toLowerCase()) ||
            room.hotel.toLowerCase().includes(filter.toLowerCase())
          );
        });

      
      const priceMatch =
        Object.keys(selectedPriceFilters).length === 0 ||
        Object.entries(selectedPriceFilters).some(([range, isSelected]) => {
          if (!isSelected) return false;
          const [minStr, maxStr] = range.split(" to ");
          const min = parseFloat(minStr);
          const max = parseFloat(maxStr);
          return room.pricePerNight >= min && room.pricePerNight <= max;
        });

      return roomMatch && priceMatch;
    });

    
    return [...filtered].sort((a, b) => {
      if (selectedSort === "Price Low To High") {
        return a.pricePerNight - b.pricePerNight;
      }
      if (selectedSort === "Price High To Low") {
        return b.pricePerNight - a.pricePerNight;
      }
      if (selectedSort === "Newest") {
        return new Date(b.createdAt) - new Date(a.createdAt);
      }
      return 0;
    });
  }, [roomsData, selectedRoomFilters, selectedPriceFilters, selectedSort]);

  return (
    <div className="px-4 mt-[200px] mb-10 lg:px-10 xl:px-20 2xl:px-40 py-10 flex flex-col-reverse lg:flex-row justify-between items-start gap-10">

      
      <div className="w-full lg:w-80 border border-gray-300 text-gray-600 rounded-lg bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-gray-300 px-5 py-4">
          <p className="font-semibold text-lg">FILTERS</p>
          <div>
            <span
              onClick={() => setOpenFilter(!openFilter)}
              className="lg:hidden cursor-pointer text-blue-600 font-medium"
            >
              {openFilter ? "Hide" : "Show"}
            </span>
            <span
              onClick={handleClearFilters}
              className="hidden lg:block cursor-pointer text-red-500 hover:underline font-medium"
            >
              Clear All
            </span>
          </div>
        </div>

        <div className={`${openFilter ? "h-auto" : "h-0 lg:h-auto"} overflow-hidden transition-all duration-700`}>
          
          <div className="px-5 pt-6">
            <p className="text-gray-500 pb-2 font-medium">Popular Filters</p>
            {roomFilter.map((room, index) => (
              <CheckBox
                key={index}
                label={room}
                selected={!!selectedRoomFilters[room]}
                onChange={(checked) => handleRoomFilterChange(checked, room)}
              />
            ))}
          </div>

          
          <div className="px-5 pt-6">
            <p className="text-gray-500 pb-2 font-medium">Price Range</p>
            {priceFilter.map((price, index) => (
              <CheckBox
                key={index}
                label={price}
                selected={!!selectedPriceFilters[price]}
                onChange={(checked) => handlePriceFilterChange(checked, price)}
              />
            ))}
          </div>

          
          <div className="px-5 pt-6 pb-6">
            <p className="text-gray-500 pb-2 font-medium">Sort By</p>
            {sortOption.map((sort, index) => (
              <RadioButton
                key={index}
                label={sort}
                selected={selectedSort === sort}
                onChange={handleSortChange}
              />
            ))}
          </div>
        </div>
      </div>

     
      <div className="flex-1">
        <div className="text-center lg:text-left mb-10">
          <h1 className="text-[#e89755] text-3xl md:text-4xl font-bold">Hotel Rooms</h1>
          <p className="text-gray-500 mt-2 max-w-3xl mx-auto lg:mx-0">
            Discover comfortable and stylish rooms tailored to every traveler’s needs — from cozy singles to luxurious suites.
          </p>
        </div>

       
        {sortedRooms.length > 0 ? (
          sortedRooms.map((roomData) => (
            <div
              key={roomData._id}
              className="flex flex-col md:flex-row items-start py-6 gap-6 border-b border-gray-200 last:border-b-0 hover:bg-gray-50 transition-colors rounded-lg px-2 -mx-2"
            >
              <img
                onClick={() => navigate(`/rooms/${roomData._id}`)}
                className="w-full md:w-64 h-48 md:h-64 rounded-xl shadow-md object-cover cursor-pointer hover:shadow-xl transition-shadow"
                src={roomData.images}
                alt={roomData.hotel}
              />

              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-800">{roomData.hotel}</h3>
                <p className="text-gray-600 font-medium">{roomData.city}</p>

               
                <div className="flex items-center text-yellow-400 my-2">
                  {Array.from({ length: roomData.rating }).map((_, i) => (
                    <FaStar key={i} />
                  ))}
                  {roomData.rating === 0 && <span className="text-gray-400 ml-2">No rating</span>}
                </div>

                
                <div className="flex items-start gap-2 text-gray-600 mb-3">
                  <FaLocationArrow className="text-gray-500 mt-0.5 flex-shrink-0" />
                  <p className="text-sm leading-relaxed">{roomData.address}</p>
                </div>

                
                <div className="mb-4 flex flex-wrap gap-2">
                  {roomData.amenities.map((item, idx) => (
                    <small
                      key={idx}
                      className="inline-block px-3 py-1 rounded-full bg-gray-200 text-gray-700 text-xs font-medium"
                    >
                      {item}
                    </small>
                  ))}
                </div>

                
                <p className="text-[#e89755] font-bold text-lg">
                  ${roomData.pricePerNight} <span className="text-sm font-normal text-gray-600">/ Night</span>
                </p>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-16 bg-gray-50 rounded-xl">
            <p className="text-gray-500 text-lg">No rooms match your filters.</p>
            <button
              onClick={handleClearFilters}
              className="mt-4 px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
      
    </div>
  );
};

export default AllHotels;