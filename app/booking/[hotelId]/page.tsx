"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { axiosInstance } from "@/lib/axios";

export default function BookingPage() {
  const { hotelId } = useParams();
  const router = useRouter();

  const [form, setForm] = useState({
    checkIn: "",
    checkOut: "",
    roomsBooked: 1,
  });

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
    <div className="p-10 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-6">Book Hotel</h1>

      <form onSubmit={handleBooking} className="space-y-4">

        <div>
          <label>Check In</label>
          <input
            type="date"
            required
            className="border p-2 w-full"
            onChange={(e) =>
              setForm({ ...form, checkIn: e.target.value })
            }
          />
        </div>

        <div>
          <label>Check Out</label>
          <input
            type="date"
            required
            className="border p-2 w-full"
            onChange={(e) =>
              setForm({ ...form, checkOut: e.target.value })
            }
          />
        </div>

        <div>
          <label>Rooms</label>
          <input
            type="number"
            min={1}
            required
            className="border p-2 w-full"
            onChange={(e) =>
              setForm({ ...form, roomsBooked: Number(e.target.value) })
            }
          />
        </div>

        <button className="bg-blue-600 text-white px-4 py-2 rounded w-full">
          Confirm Booking
        </button>
      </form>
    </div>
  );
}