"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { axiosInstance } from "@/lib/axios";

export default function CreateHotel() {
  const router = useRouter();
  const [form, setForm] = useState<any>({});
  const [images, setImages] = useState<FileList | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    Object.keys(form).forEach((key) => {
      formData.append(key, form[key]);
    });

    if (images) {
      Array.from(images).forEach((file) => formData.append("images", file));
    }

    try {
      await axiosInstance.post("/hotel", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      router.push("/dashboard");
    } catch (error) {
      alert("Failed to create hotel");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F4F8F6] to-[#E8F1EE] flex items-center justify-center p-6">
      <div className="w-full max-w-xl bg-[#FDFEFE] rounded-3xl shadow-xl p-8 border border-gray-100">
        <h1 className="text-3xl font-bold text-[#1F4037] mb-6 text-center">
          Create Hotel
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">

          <input
            placeholder="Hotel Name"
            className="border border-gray-300 p-3 w-full rounded-xl text-black focus:outline-none focus:ring-2 focus:ring-[#1F4037]"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />

          <input
            placeholder="Location"
            className="border border-gray-300 p-3 w-full rounded-xl text-black focus:outline-none focus:ring-2 focus:ring-[#1F4037]"
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            required
          />

          <textarea
            placeholder="Description"
            className="border border-gray-300 p-3 w-full rounded-xl text-black focus:outline-none focus:ring-2 focus:ring-[#1F4037]"
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            required
          />

          <input
            type="number"
            placeholder="Price Per Night"
            className="border border-gray-300 p-3 w-full rounded-xl text-black focus:outline-none focus:ring-2 focus:ring-[#1F4037]"
            onChange={(e) =>
              setForm({ ...form, pricePerNight: Number(e.target.value) })
            }
            required
          />

          <input
            type="number"
            placeholder="Total Rooms"
            className="border border-gray-300 p-3 w-full rounded-xl text-black focus:outline-none focus:ring-2 focus:ring-[#1F4037]"
            onChange={(e) =>
              setForm({ ...form, totalRooms: Number(e.target.value) })
            }
            required
          />

          <input
            type="number"
            placeholder="Available Rooms"
            className="border border-gray-300 p-3 w-full rounded-xl text-black focus:outline-none focus:ring-2 focus:ring-[#1F4037]"
            onChange={(e) =>
              setForm({ ...form, availableRooms: Number(e.target.value) })
            }
            required
          />

          <input
            type="file"
            multiple
            className="border border-gray-300 p-3 w-full rounded-xl bg-[#F4F8F6] text-black"
            onChange={(e) => setImages(e.target.files)}
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#1F4037] text-white py-3 rounded-xl hover:bg-[#16302A] transition font-semibold shadow-md"
          >
            {loading ? "Creating..." : "Create Hotel"}
          </button>
        </form>
      </div>
    </div>
  );
}