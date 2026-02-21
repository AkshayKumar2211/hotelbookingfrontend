"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { axiosInstance } from "@/lib/axios";

interface Blog {
  _id: string;
  title: string;
  content: string;
  author: string;
}

export default function BlogList() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const router = useRouter();

  useEffect(() => {
    const fetchBlogs = async () => {
      const res = await axiosInstance.get("/blog");
      setBlogs(res.data);
    };
    fetchBlogs();
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F9F8] p-10">
      <h1 className="text-4xl font-bold text-[#2F5D50] mb-10 text-center">
        Latest Blogs
      </h1>

      <div className="grid md:grid-cols-3 gap-8">
        {blogs.map((blog) => (
          <div
            key={blog._id}
            className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col"
          >
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <h2 className="text-xl font-semibold text-[#2F5D50] mb-2">
                  {blog.title}
                </h2>
                <p className="text-gray-600 line-clamp-3">{blog.content}</p>
              </div>

              <button
                onClick={() => router.push(`/blogs/${blog._id}`)}
                className="mt-4 bg-[#2F5D50] text-white py-2 rounded-lg hover:bg-[#1F4037] transition"
              >
                Read More
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}