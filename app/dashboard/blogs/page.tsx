"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { axiosInstance } from "@/lib/axios";

interface Blog {
  _id: string;
  title: string;
  author: string;
  content: string;
  isPublished: boolean;
}

export default function BlogDashboard() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const router = useRouter();

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    const res = await axiosInstance.get("/blog");
    setBlogs(res.data);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure?")) return;
    await axiosInstance.delete(`/blog/${id}`);
    setBlogs((prev) => prev.filter((b) => b._id !== id));
  };

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Manage Blogs</h1>

      <Link
        href="/dashboard/blogs/create"
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        + Create Blog
      </Link>

      <div className="mt-6 space-y-4">
        {blogs.map((blog) => (
          <div
            key={blog._id}
            className="border p-4 flex justify-between items-center rounded shadow-sm hover:shadow-md"
          >
            <div>
              <h2 className="text-xl font-semibold">{blog.title}</h2>
              <p className="text-gray-600">By {blog.author}</p>
              <p className="text-sm mt-1">
                Status: {blog.isPublished ? "Published" : "Draft"}
              </p>
            </div>

            <div className="space-x-3">
              <Link
                href={`/dashboard/blogs/edit/${blog._id}`}
                className="bg-yellow-500 px-3 py-1 text-white rounded"
              >
                Edit
              </Link>

              <button
                onClick={() => handleDelete(blog._id)}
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