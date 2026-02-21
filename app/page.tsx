"use client";

import { useEffect, useState } from "react";
import { axiosInstance } from "@/lib/axios";
import { useRouter } from "next/navigation";

interface Hotel {
  _id: string;
  name: string;
  location: string;
  description: string;
  pricePerNight: number;
  totalRooms: number;
  availableRooms: number;
  images: string[];
}

export default function HomePage() {
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const router = useRouter();

  useEffect(() => {
    fetchHotels();
  }, []);

  const fetchHotels = async () => {
    const res = await axiosInstance.get("/hotel");
    setHotels(res.data);
  };

  const BASE_URL = "http://localhost:3000"; 

  return (
    <div className="bg-[#F7F9F8] min-h-screen text-gray-800">
      
      {/* HERO */}
      <div className="bg-[#EAF2EF] py-20 text-center px-6">
        <h1 className="text-4xl md:text-5xl font-bold text-[#2F5D50] mb-4">
          Find Your Perfect Escape
        </h1>
        <p className="text-gray-600 text-lg">
          Beautiful stays at the best prices.
        </p>
      </div>

      {/* HOTELS */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-semibold text-center text-[#2F5D50] mb-12">
          Explore Hotels
        </h2>

        <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-10">
          {hotels.map((hotel) => {
            const imageUrl =
              hotel.images && hotel.images.length > 0
                ? `${BASE_URL}/${hotel.images[0]}`
                : "/no-image.jpg";

            return (
              <div
                key={hotel._id}
                className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition duration-300 overflow-hidden"
              >
                {/* Image */}
                <div className="relative">
                  <img
                    src={imageUrl}
                    alt={hotel.name}
                    className="h-64 w-full object-cover"
                  />

                  <span className="absolute top-4 left-4 bg-[#D4A373] text-white px-3 py-1 rounded-full text-sm shadow">
                    ₹ {hotel.pricePerNight} / night
                  </span>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-[#2F5D50] mb-2">
                    {hotel.name}
                  </h3>

                  <p className="text-gray-500 mb-2">
                    📍 {hotel.location}
                  </p>

                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {hotel.description}
                  </p>

                  <p className="text-sm mb-1">
                    🏨 Available Rooms:{" "}
                    <span className="font-medium text-[#2F5D50]">
                      {hotel.availableRooms}
                    </span>
                  </p>

                  <p className="text-sm mb-4">
                    🏢 Total Rooms: {hotel.totalRooms}
                  </p>

                  <button
                    onClick={() => router.push(`/hotels/${hotel._id}`)}
                    className="w-full border border-[#2F5D50] text-[#2F5D50] py-2 rounded-lg hover:bg-[#2F5D50] hover:text-white transition"
                  >
                    View Details
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {hotels.length === 0 && (
          <p className="text-center text-gray-400 mt-10">
            No hotels available.
          </p>
        )}
      </div>

      {/* FOOTER */}
      <div className="bg-[#2F5D50] text-white py-8 text-center">
        <h3 className="text-xl font-semibold mb-2">StayNest</h3>
        <p className="text-sm opacity-80">
          © 2026 StayNest. Crafted for comfort.
        </p>
      </div>
    </div>
  );
}