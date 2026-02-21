"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { axiosInstance } from "@/lib/axios";

interface Hotel {
  _id: string;
  name: string;
  location: string;
  description: string;
  pricePerNight: number;
  totalRooms: number;
  availableRooms: number;
  images: string[];
}

interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
}

interface Blog {
  _id: string;
  title: string;
  author: string;
  content: string;
  isPublished: boolean;
}

export default function AdminDashboard() {
  const router = useRouter();

  const [currentSection, setCurrentSection] = useState<
    "hotels" | "users" | "blogs"
  >("hotels");

  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loggedInUser, setLoggedInUser] = useState<{ name: string; role: string } | null>(null);

  const BASE_URL = "http://localhost:3000";

  // Load logged-in user
  useEffect(() => {
    if (typeof window !== "undefined") {
      const userData = localStorage.getItem("user");
if (userData) {
  try {
    setLoggedInUser(JSON.parse(userData));
  } catch {
    console.error("Invalid user data in localStorage");
    localStorage.removeItem("user");
    router.push("/login");
  }
}
      else router.push("/login");
    }
  }, []);

  // Fetch data only if SUPER_ADMIN
  useEffect(() => {
    if (loggedInUser?.role === "SUPER_ADMIN") {
      fetchHotels();
      fetchBlogs();
    }
  }, [loggedInUser]);

  useEffect(() => {
    if (loggedInUser?.role === "SUPER_ADMIN" && currentSection === "users") {
      fetchUsers();
    }
  }, [currentSection, loggedInUser]);

  const fetchHotels = async () => {
    try {
      const res = await axiosInstance.get("/hotel");
      setHotels(res.data);
    } catch (error) {
      console.error("Failed to fetch hotels", error);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await axiosInstance.get("/user");
      setUsers(res.data);
    } catch (error) {
      console.error("Failed to fetch users", error);
    }
  };

  const fetchBlogs = async () => {
    try {
      const res = await axiosInstance.get("/blog");
      setBlogs(res.data);
    } catch (error) {
      console.error("Failed to fetch blogs", error);
    }
  };

  const handleDeleteHotel = async (id: string) => {
    if (!confirm("Are you sure you want to delete this hotel?")) return;
    try {
      await axiosInstance.delete(`/hotel/${id}`);
      setHotels((prev) => prev.filter((h) => h._id !== id));
    } catch {
      alert("Failed to delete hotel");
    }
  };

  const handleDeleteUser = async (id: string) => {
    if (!confirm("Are you sure you want to delete this user?")) return;
    try {
      await axiosInstance.delete(`/user/${id}`);
      setUsers((prev) => prev.filter((u) => u._id !== id));
    } catch {
      alert("Failed to delete user");
    }
  };

  const handleDeleteBlog = async (id: string) => {
    if (!confirm("Are you sure you want to delete this blog?")) return;
    try {
      await axiosInstance.delete(`/blog/${id}`);
      setBlogs((prev) => prev.filter((b) => b._id !== id));
    } catch {
      alert("Failed to delete blog");
    }
  };

  // Greeting based on time
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 16) return "Good Afternoon";
    if (hour < 20) return "Good Evening";
    return "Good Night";
  };

  // Show greeting for non-SUPER_ADMIN users
  if (!loggedInUser) return null;

  if (loggedInUser.role !== "SUPER_ADMIN") {
    return (
      <div className="bg-white min-h-screen flex items-center justify-center p-10">
        <h2 className="text-3xl font-semibold text-gray-700 text-center">
          {getGreeting()}, {loggedInUser.name} ({loggedInUser.role.replaceAll("_", " ")})
        </h2>
      </div>
    );
  }

  // SUPER_ADMIN dashboard
  return (
    <div className="bg-white min-h-screen p-10">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      {/* Section Buttons */}
      <div className="flex gap-4 mb-8">
        <button
          onClick={() => setCurrentSection("hotels")}
          className={`px-4 py-2 rounded ${
            currentSection === "hotels"
              ? "bg-[#2F5D50] text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Manage Hotels
        </button>
        <button
          onClick={() => setCurrentSection("users")}
          className={`px-4 py-2 rounded ${
            currentSection === "users"
              ? "bg-[#2F5D50] text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Manage Users
        </button>
        <button
          onClick={() => setCurrentSection("blogs")}
          className={`px-4 py-2 rounded ${
            currentSection === "blogs"
              ? "bg-[#2F5D50] text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Manage Blogs
        </button>
      </div>

      {/* HOTELS SECTION */}
      {currentSection === "hotels" && (
        <>
          <button
            onClick={() => router.push("/dashboard/create")}
            className="bg-green-600 text-white px-4 py-2 rounded mb-6"
          >
            + Create Hotel
          </button>

          <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6">
            {hotels.map((hotel) => {
              const imageUrl =
                hotel.images && hotel.images.length > 0
                  ? `${BASE_URL}/${hotel.images[0]}`
                  : "/no-image.jpg";

              return (
                <div
                  key={hotel._id}
                  className="bg-gray-50 rounded-2xl shadow-sm p-4 flex flex-col"
                >
                  <img
                    src={imageUrl}
                    alt={hotel.name}
                    className="h-40 w-full object-cover rounded-lg mb-3"
                  />
                  <h2 className="text-lg font-semibold">{hotel.name}</h2>
                  <p className="text-gray-500">{hotel.location}</p>
                  <p className="text-sm mb-2">
                    🏨 Available: {hotel.availableRooms} | Total: {hotel.totalRooms}
                  </p>
                  <div className="mt-auto flex gap-2">
                    <button
                      onClick={() =>
                        router.push(`/dashboard/edit/${hotel._id}`)
                      }
                      className="bg-yellow-500 px-3 py-1 text-white rounded"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteHotel(hotel._id)}
                      className="bg-red-600 px-3 py-1 text-white rounded"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* USERS SECTION */}
      {currentSection === "users" && (
        <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6">
          {users.map((user) => (
            <div
              key={user._id}
              className="bg-gray-50 rounded-2xl shadow-sm p-4 flex flex-col"
            >
              <h2 className="text-lg font-semibold">{user.name}</h2>
              <p className="text-gray-500">{user.email}</p>
              <p className="text-sm mb-2">Role: {user.role}</p>
              <div className="mt-auto flex gap-2">
                <button
                  onClick={() => handleDeleteUser(user._id)}
                  className="bg-red-600 px-3 py-1 text-white rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* BLOGS SECTION */}
      {currentSection === "blogs" && (
        <>
          <button
            onClick={() => router.push("/dashboard/blogs/create")}
            className="bg-green-600 text-white px-4 py-2 rounded mb-6"
          >
            + Create Blog
          </button>

          <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6">
            {blogs.map((blog) => (
              <div
                key={blog._id}
                className="bg-gray-50 rounded-2xl shadow-sm p-4 flex flex-col"
              >
                <h2 className="text-lg font-semibold">{blog.title}</h2>
                <p className="text-gray-500 mb-2">Author: {blog.author}</p>
                <p className="text-sm line-clamp-3 mb-3">{blog.content}</p>
                <div className="mt-auto flex gap-2">
                  <button
                    onClick={() => router.push(`/blogs/${blog._id}`)}
                    className="bg-blue-500 px-3 py-1 text-white rounded"
                  >
                    Read More
                  </button>
                  <button
                    onClick={() => handleDeleteBlog(blog._id)}
                    className="bg-red-600 px-3 py-1 text-white rounded"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Empty state */}
      {(currentSection === "hotels" && hotels.length === 0) ||
      (currentSection === "users" && users.length === 0) ||
      (currentSection === "blogs" && blogs.length === 0) ? (
        <p className="text-center text-gray-400 mt-10">
          No {currentSection} found.
        </p>
      ) : null}
    </div>
  );
}