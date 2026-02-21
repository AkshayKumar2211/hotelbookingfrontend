"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { axiosInstance } from "@/lib/axios";

interface Blog {
  title: string;
  content: string;
  author: string;
  isPublished: boolean;
}

export default function EditBlog() {
  const { id } = useParams();
  const router = useRouter();

  const [form, setForm] = useState<Blog>({
    title: "",
    content: "",
    author: "",
    isPublished: true,
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) fetchBlog();
  }, [id]);

  const fetchBlog = async () => {
    try {
      const res = await axiosInstance.get(`/blog/${id}`);
      setForm(res.data);
    } catch (err) {
      alert("Failed to fetch blog");
    }
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axiosInstance.patch(`/blog/${id}`, form);
      router.push("/admin/dashboard/blogs");
    } catch (err) {
      alert("Failed to update blog");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Edit Blog
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            placeholder="Title"
            className="border border-gray-300 p-3 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-black"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />

          <textarea
            placeholder="Content"
            className="border border-gray-300 p-3 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-black"
            required
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
          />

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={form.isPublished}
              onChange={(e) =>
                setForm({ ...form, isPublished: e.target.checked })
              }
            />
            Published
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition font-semibold shadow-md"
          >
            {loading ? "Updating..." : "Update Blog"}
          </button>
        </form>
      </div>
    </div>
  );
}