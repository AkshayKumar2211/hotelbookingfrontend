"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { axiosInstance } from "@/lib/axios";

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

export default function HotelDetail() {
  const { id } = useParams();
  const router = useRouter();
  const [hotel, setHotel] = useState<Hotel | null>(null);

  const BASE_URL = "http://localhost:3000"; // backend URL

  useEffect(() => {
    if (id) fetchHotel();
  }, [id]);

  const fetchHotel = async () => {
    try {
      const res = await axiosInstance.get(`/hotel/${id}`);
      setHotel(res.data);
    } catch (error) {
      console.error("Failed to fetch hotel", error);
    }
  };

  const handleBooking = () => {
    router.push(`/booking/${id}`);
  };

  if (!hotel)
    return (
      <div className="bg-[#F7F9F8] min-h-screen flex items-center justify-center">
        <p className="text-gray-500 text-lg">Loading hotel details...</p>
      </div>
    );

  return (
    <div className="bg-[#F7F9F8] min-h-screen py-12 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Hotel Header */}
        <h1 className="text-4xl font-bold text-[#2F5D50] mb-2">
          {hotel.name}
        </h1>

        <p className="text-gray-600 mb-8 text-lg">
          📍 {hotel.location}
        </p>

        {/* Image Gallery */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {hotel.images?.map((img, index) => (
            <img
              key={index}
              src={`${BASE_URL}/${img}`}
              alt="hotel"
              className="h-64 w-full object-cover rounded-2xl shadow-sm hover:shadow-lg transition"
            />
          ))}
        </div>

        {/* Details Section */}
        <div className="grid md:grid-cols-3 gap-10">

          {/* Left - Description */}
          <div className="md:col-span-2 bg-white p-8 rounded-2xl shadow-sm">
            <h2 className="text-2xl font-semibold text-[#2F5D50] mb-4">
              About this hotel
            </h2>

            <p className="text-gray-600 leading-relaxed">
              {hotel.description}
            </p>
          </div>

          {/* Right - Booking Card */}
          <div className="bg-white p-8 rounded-2xl shadow-md h-fit">
            <h3 className="text-2xl font-semibold text-[#2F5D50] mb-4">
              ₹ {hotel.pricePerNight}
              <span className="text-gray-500 text-base"> / night</span>
            </h3>

            <div className="mb-4 text-sm text-gray-600">
              🏨 Total Rooms: {hotel.totalRooms}
            </div>

            <div className="mb-6 text-sm text-gray-600">
              🛏 Available Rooms:{" "}
              <span className="font-medium text-[#2F5D50]">
                {hotel.availableRooms}
              </span>
            </div>

            <button
              onClick={handleBooking}
              className="w-full bg-[#2F5D50] text-white py-3 rounded-xl hover:bg-[#244A40] transition"
            >
              Book This Hotel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}