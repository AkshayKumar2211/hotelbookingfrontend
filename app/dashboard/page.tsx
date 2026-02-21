"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {jwtDecode} from "jwt-decode";
import { axiosInstance } from "@/lib/axios";

interface DecodedToken {
  role: string;
}

export default function AdminDashboard() {
  const [hotels, setHotels] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    const decoded: DecodedToken = jwtDecode(token);

    if (decoded.role !== "SUPER_ADMIN") {
      router.push("/");
      return;
    }

    fetchHotels();
  }, []);

  const fetchHotels = async () => {
    const res = await axiosInstance.get("/hotel");
    setHotels(res.data);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure?")) return;

    await axiosInstance.delete(`/hotel/${id}`);
    setHotels((prev) => prev.filter((h) => h._id !== id));
  };

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      <Link
        href="/admin/dashboard/create"
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        + Create Hotel
      </Link>

      <div className="mt-6 space-y-4">
        {hotels.map((hotel) => (
          <div
            key={hotel._id}
            className="border p-4 flex justify-between items-center rounded"
          >
            <div>
              <h2 className="text-xl font-semibold">{hotel.name}</h2>
              <p>{hotel.location}</p>
            </div>

            <div className="space-x-3">
              <Link
                href={`/admin/dashboard/edit/${hotel._id}`}
                className="bg-yellow-500 px-3 py-1 text-white rounded"
              >
                Edit
              </Link>

              <button
                onClick={() => handleDelete(hotel._id)}
                className="bg-red-600 px-3 py-1 text-white rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}