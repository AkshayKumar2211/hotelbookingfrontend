"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { jwtDecode } from "jwt-decode";
import { axiosInstance } from "@/lib/axios";

interface DecodedToken {
  role: string;
}

export default function AdminDashboard() {
  const [hotels, setHotels] = useState<any[]>([]);
  const [stats, setStats] = useState({
    totalHotels: 0,
    totalUsers: 0,
  });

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

    fetchData();
  }, []);

  const fetchData = async () => {
    const hotelRes = await axiosInstance.get("/hotel");
    const userRes = await axiosInstance.get("/user");

    console.log("hotels",hotelRes);


    setHotels(hotelRes.data);

    setStats({
      totalHotels: hotelRes.data.length,
      totalUsers: userRes.data.length,
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure?")) return;

    await axiosInstance.delete(`/hotel/${id}`);
    setHotels((prev) => prev.filter((h) => h._id !== id));

    setStats((prev) => ({
      ...prev,
      totalHotels: prev.totalHotels - 1,
    }));
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">
        Admin Dashboard
      </h1>

      {/* ===== STATS SECTION ===== */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <div className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-blue-500">
          <h2 className="text-gray-500 text-sm">Total Hotels</h2>
          <p className="text-3xl font-bold text-blue-600">
            {stats.totalHotels}
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-purple-500">
          <h2 className="text-gray-500 text-sm">Total Users</h2>
          <p className="text-3xl font-bold text-purple-600">
            {stats.totalUsers}
          </p>
        </div>
      </div>

      {/* ===== CREATE BUTTON ===== */}
      <Link
        href="/dashboard/create"
        className="bg-indigo-600 text-white px-6 py-2 rounded-lg shadow hover:bg-indigo-700 transition"
      >
        + Create Hotel
      </Link>

            <Link
        href="/dashboard/blogs"
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        + Manage Blogs
      </Link>

      {/* ===== HOTEL LIST ===== */}
      <div className="mt-8 space-y-4">
        {hotels.map((hotel) => (
          <div
            key={hotel._id}
            className="bg-white p-5 flex justify-between items-center rounded-2xl shadow-md"
          >
            <div>
              <h2 className="text-xl font-semibold text-gray-800">
                {hotel.name}
              </h2>
              <p className="text-gray-500">{hotel.location}</p>
            </div>

            <div className="space-x-3">
              <Link
                href={`/dashboard/edit/${hotel._id}`}
                className="bg-yellow-500 px-4 py-2 text-white rounded-lg hover:opacity-80 transition"
              >
                Edit
              </Link>

              <button
                onClick={() => handleDelete(hotel._id)}
                className="bg-red-600 px-4 py-2 text-white rounded-lg hover:opacity-80 transition"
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