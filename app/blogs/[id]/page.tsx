"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { axiosInstance } from "@/lib/axios";

interface Blog {
  title: string;
  content: string;
  author: string;
  isPublished: boolean;
  createdAt: string;
}

export default function BlogDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [blog, setBlog] = useState<Blog | null>(null);

  useEffect(() => {
    if (id) fetchBlog();
  }, [id]);

  const fetchBlog = async () => {
    try {
      const res = await axiosInstance.get(`/blog/${id}`);
      setBlog(res.data);
    } catch (error) {
      alert("Failed to fetch blog");
      router.push("/blogs");
    }
  };

  if (!blog) return <p className="p-10 text-center">Loading...</p>;

  return (
    <div className="min-h-screen bg-[#F7F9F8] p-10">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-4xl font-bold text-[#2F5D50] mb-4">{blog.title}</h1>
        <p className="text-gray-500 mb-4">
          By <span className="font-semibold">{blog.author}</span> |{" "}
          {new Date(blog.createdAt).toLocaleDateString()}
        </p>

        <div className="text-gray-700 text-lg leading-relaxed mb-6">
          {blog.content.split("\n").map((para, idx) => (
            <p key={idx} className="mb-4">{para}</p>
          ))}
        </div>

        <button
          onClick={() => router.back()}
          className="bg-[#2F5D50] text-white px-6 py-2 rounded-lg hover:bg-[#1f4337] transition"
        >
          Back
        </button>
      </div>
    </div>
  );
}