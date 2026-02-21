"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { axiosInstance } from "@/lib/axios";

export default function BookingPage() {
  const { hotelId } = useParams();
  const router = useRouter();

  const [form, setForm] = useState({
    checkIn: "",
    checkOut: "",
    roomsBooked: 1,
  });

 
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
    }
  }, [router]);

  const handleBooking = async (e: any) => {
    e.preventDefault();

    try {
      await axiosInstance.post("/booking", {
        hotelId,
        checkIn: form.checkIn,
        checkOut: form.checkOut,
        roomsBooked: Number(form.roomsBooked),
      });

      alert("Booking Successful 🎉");
      router.push("/my-bookings");
    } catch (error: any) {
      alert(error.response?.data?.message || "Booking failed");
    }
  };

  return (
    <div className="bg-[#F7F9F8] min-h-screen flex items-center justify-center px-6 py-12">
      <div className="bg-white shadow-md rounded-2xl p-10 w-full max-w-lg">
        <h1 className="text-3xl font-bold text-[#2F5D50] mb-8 text-center">
          Book Your Stay
        </h1>

        <form onSubmit={handleBooking} className="space-y-6">

          <div>
            <label className="block mb-2 text-sm font-medium text-gray-600">
              Check In Date
            </label>
            <input
              type="date"
              required
              className="w-full border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-[#2F5D50]"
              onChange={(e) =>
                setForm({ ...form, checkIn: e.target.value })
              }
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-gray-600">
              Check Out Date
            </label>
            <input
              type="date"
              required
              className="w-full border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-[#2F5D50]"
              onChange={(e) =>
                setForm({ ...form, checkOut: e.target.value })
              }
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-gray-600">
              Number of Rooms
            </label>
            <input
              type="number"
              min={1}
              required
              className="w-full border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-[#2F5D50]"
              value={form.roomsBooked}
              onChange={(e) =>
                setForm({ ...form, roomsBooked: Number(e.target.value) })
              }
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#2F5D50] text-white py-3 rounded-xl hover:bg-[#244A40] transition"
          >
            Confirm Booking
          </button>

        </form>
      </div>
    </div>
  );
}