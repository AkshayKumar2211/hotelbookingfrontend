"use client";

import { useEffect, useState } from "react";
import { axiosInstance } from "@/lib/axios";

export default function ContactPage() {
  const [hotels, setHotels] = useState<any[]>([]);

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const res = await axiosInstance.get("/hotel");
        setHotels(res.data);
      } catch (error) {
        console.error(error);
        // fallback dummy data
        setHotels([
          {
            _id: "1",
            name: "Ak Hotels",
            location: "Zirakpur",
            pricePerNight: 1200,
            images: [],
          },
          {
            _id: "2",
            name: "Royal Stay",
            location: "Chandigarh",
            pricePerNight: 2500,
            images: [],
          },
        ]);
      }
    };

    fetchHotels();
  }, []);

  const openRandomMap = () => {
    if (hotels.length === 0) return;

    const hotel = hotels[Math.floor(Math.random() * hotels.length)];

    // Random location for demo
    const lat = (28 + Math.random()).toFixed(6);
    const lng = (77 + Math.random()).toFixed(6);
    const url = `https://www.google.com/maps?q=${lat},${lng}`;

    window.open(url, "_blank");
  };

  return (
    <div className="min-h-screen bg-[#F7F9F8] text-gray-800">
      <div className="max-w-6xl mx-auto py-20 px-6">

        <h1 className="text-5xl font-bold text-[#2F5D50] mb-6 text-center">
          Contact Us
        </h1>
        <p className="text-gray-600 text-lg mb-12 text-center">
          Get in touch with us or explore one of our hotels on the map.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {hotels.map((hotel) => {
            const imageUrl =
              hotel.images && hotel.images.length > 0
                ? `http://localhost:3000/${hotel.images[0]}`
                : "/no-image.jpg";

            return (
              <div
                key={hotel._id}
                className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col"
              >
                <img
                  src={imageUrl}
                  alt={hotel.name}
                  className="h-48 w-full object-cover"
                />

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h2 className="text-xl font-semibold text-[#2F5D50] mb-1">
                      {hotel.name}
                    </h2>
                    <p className="text-gray-600 mb-1">📍 {hotel.location}</p>
                    <p className="text-gray-700 font-medium mb-3">
                      ₹ {hotel.pricePerNight} / night
                    </p>
                  </div>

                  <button
                    onClick={openRandomMap}
                    className="mt-auto bg-[#2F5D50] text-white py-2 rounded-lg hover:bg-[#1F4037] transition font-semibold"
                  >
                    View Map
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {hotels.length === 0 && (
          <p className="text-center text-gray-400 mt-10">No hotels available.</p>
        )}
      </div>
    </div>
  );
}