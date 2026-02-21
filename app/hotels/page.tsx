"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { axiosInstance } from "@/lib/axios";

export default function HotelPage() {
  const [hotels, setHotels] = useState<any[]>([]);

  useEffect(() => {
    const fetchHotels = async () => {
      const res = await axiosInstance.get("/hotel");
      setHotels(res.data);
    };

    fetchHotels();
  }, []);

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">All Hotels</h1>

      <div className="grid grid-cols-3 gap-6">
        {hotels.map((hotel) => (
          <div key={hotel._id} className="border p-4 rounded shadow">
            <img
              src={`http://localhost:3000/${hotel.images?.[0]}`}
              className="h-40 w-full object-cover"
            />

            <h2 className="text-xl font-semibold mt-2">
              {hotel.name}
            </h2>

            <p>{hotel.location}</p>
            <p>₹ {hotel.pricePerNight}</p>

            <Link
              href={`/hotel/${hotel._id}`}
              className="bg-blue-500 text-white px-4 py-2 mt-3 inline-block"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}