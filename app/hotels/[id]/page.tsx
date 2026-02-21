"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { axiosInstance } from "@/lib/axios";

export default function HotelDetail() {
  const { id } = useParams();
  const router = useRouter();
  const [hotel, setHotel] = useState<any>(null);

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

  if (!hotel) return <p className="p-10">Loading...</p>;

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-4">{hotel.name}</h1>

      <p className="mb-4 text-gray-600">{hotel.location}</p>

      <div className="grid grid-cols-3 gap-4">
        {hotel.images?.map((img: string, index: number) => (
          <img
            key={index}
            src={`http://localhost:3000/${img}`}
            alt="hotel"
            className="h-60 w-full object-cover rounded"
          />
        ))}
      </div>

      <p className="mt-6 mb-6">{hotel.description}</p>

      {/* ✅ Book Hotel Button */}
      <button
        onClick={handleBooking}
        className="bg-black text-white px-6 py-3 rounded hover:bg-gray-800"
      >
        Book Hotel
      </button>
    </div>
  );
}