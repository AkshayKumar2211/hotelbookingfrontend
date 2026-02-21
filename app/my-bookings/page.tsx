"use client";

import { useEffect, useState } from "react";
import { axiosInstance } from "@/lib/axios";

export default function MyBookings() {
  const [bookings, setBookings] = useState<any[]>([]);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    const res = await axiosInstance.get("/booking/my");
    setBookings(res.data);
  };

  const cancelBooking = async (id: string) => {
    await axiosInstance.delete(`/booking/${id}`);
    fetchBookings();
  };

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">My Bookings</h1>

      {bookings.map((booking) => (
        <div key={booking._id} className="border p-4 mb-4 rounded">
          <h2 className="text-xl font-semibold">
            {booking.hotel.name}
          </h2>

          <p>Check In: {new Date(booking.checkIn).toDateString()}</p>
          <p>Check Out: {new Date(booking.checkOut).toDateString()}</p>
          <p>Rooms: {booking.roomsBooked}</p>
          <p>Total: ₹ {booking.totalPrice}</p>
          <p>Status: {booking.status}</p>

          {booking.status === "CONFIRMED" && (
            <button
              onClick={() => cancelBooking(booking._id)}
              className="mt-3 bg-red-600 text-white px-3 py-1 rounded"
            >
              Cancel Booking
            </button>
          )}
        </div>
      ))}
    </div>
  );
}