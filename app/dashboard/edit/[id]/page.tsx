"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { axiosInstance } from "@/lib/axios";

export default function EditHotel() {
  const { id } = useParams();
  const router = useRouter();

  const [hotel, setHotel] = useState<any>(null);
  const [newImages, setNewImages] = useState<FileList | null>(null);
  const [removedImages, setRemovedImages] = useState<string[]>([]);

  useEffect(() => {
    if (!id) return;

    const fetchHotel = async () => {
      const res = await axiosInstance.get(`/hotel/${id}`);
      setHotel(res.data);
    };

    fetchHotel();
  }, [id]);

  const toggleRemoveImage = (img: string) => {
    setRemovedImages((prev) =>
      prev.includes(img)
        ? prev.filter((i) => i !== img)
        : [...prev, img]
    );
  };

  const handleUpdate = async (e: any) => {
    e.preventDefault();

    const formData = new FormData();

    Object.keys(hotel).forEach((key) => {
      if (key !== "images") {
        formData.append(key, hotel[key]);
      }
    });

    removedImages.forEach((img) =>
      formData.append("removedImages", img)
    );

    if (newImages) {
      Array.from(newImages).forEach((file) =>
        formData.append("images", file)
      );
    }

    await axiosInstance.put(`/hotel/${id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    router.push("/admin/dashboard");
  };

  if (!hotel) return <div>Loading...</div>;

  return (
    <div className="p-10 max-w-lg">
      <h1 className="text-2xl font-bold mb-4">Edit Hotel</h1>

      <form onSubmit={handleUpdate} className="space-y-4">

        <input
          value={hotel.name}
          onChange={(e) =>
            setHotel({ ...hotel, name: e.target.value })
          }
          className="border p-2 w-full"
        />

        <input
          value={hotel.location}
          onChange={(e) =>
            setHotel({ ...hotel, location: e.target.value })
          }
          className="border p-2 w-full"
        />

        <textarea
          value={hotel.description}
          onChange={(e) =>
            setHotel({ ...hotel, description: e.target.value })
          }
          className="border p-2 w-full"
        />

        <h3 className="font-semibold">Existing Images</h3>

        <div className="flex gap-3 flex-wrap">
          {hotel.images?.map((img: string) => (
            <div key={img}>
              <img
                src={`http://localhost:5000/${img}`}
                className="h-24 w-24 object-cover"
              />
              <button
                type="button"
                onClick={() => toggleRemoveImage(img)}
                className="text-red-500 text-sm"
              >
                {removedImages.includes(img)
                  ? "Undo"
                  : "Remove"}
              </button>
            </div>
          ))}
        </div>

        <input
          type="file"
          multiple
          onChange={(e) => setNewImages(e.target.files)}
        />

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Update Hotel
        </button>
      </form>
    </div>
  );
}