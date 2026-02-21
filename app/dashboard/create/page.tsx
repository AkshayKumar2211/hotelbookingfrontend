"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { axiosInstance } from "@/lib/axios";

export default function CreateHotel() {
  const router = useRouter();
  const [form, setForm] = useState<any>({});
  const [images, setImages] = useState<FileList | null>(null);

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const formData = new FormData();

    Object.keys(form).forEach((key) => {
      formData.append(key, form[key]);
    });

    if (images) {
      Array.from(images).forEach((file) => {
        formData.append("images", file);
      });
    }

    await axiosInstance.post("/hotel", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    router.push("/admin/dashboard");
  };

  return (
    <div className="p-10 max-w-lg">
      <h1 className="text-2xl font-bold mb-4">Create Hotel</h1>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          placeholder="Name"
          className="border p-2 w-full"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          placeholder="Location"
          className="border p-2 w-full"
          onChange={(e) => setForm({ ...form, location: e.target.value })}
        />

        <textarea
          placeholder="Description"
          className="border p-2 w-full"
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <input
          type="number"
          placeholder="Price Per Night"
          className="border p-2 w-full"
          onChange={(e) =>
            setForm({ ...form, pricePerNight: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Total Rooms"
          className="border p-2 w-full"
          onChange={(e) =>
            setForm({ ...form, totalRooms: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Available Rooms"
          className="border p-2 w-full"
          onChange={(e) =>
            setForm({ ...form, availableRooms: e.target.value })
          }
        />

        <input
          type="file"
          multiple
          onChange={(e) => setImages(e.target.files)}
        />

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Create Hotel
        </button>
      </form>
    </div>
  );
}