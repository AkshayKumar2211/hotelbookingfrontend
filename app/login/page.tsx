"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { axiosInstance } from "@/lib/axios";

export default function LoginPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    try {
      const res = await axiosInstance.post("/auth/login", form);

      localStorage.setItem("token", res.data.token);
     localStorage.setItem("user", JSON.stringify(res.data.user));

      router.push("/dashboard");
    } catch (error: any) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="bg-[#F7F9F8] min-h-screen flex items-center justify-center px-6">
      
      <div className="bg-white shadow-md rounded-2xl p-10 w-full max-w-md">
        
        <h1 className="text-3xl font-bold text-[#2F5D50] mb-8 text-center">
          Welcome Back
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Email */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-600">
              Email Address
            </label>
            <input
              name="email"
              type="email"
              required
              placeholder="Enter your email"
              onChange={handleChange}
              className="w-full border border-gray-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2F5D50]"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-600">
              Password
            </label>
            <input
              name="password"
              type="password"
              required
              placeholder="Enter your password"
              onChange={handleChange}
              className="w-full border border-gray-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2F5D50]"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-[#2F5D50] text-white py-3 rounded-xl hover:bg-[#244A40] transition duration-300 shadow-sm"
          >
            Login
          </button>

        </form>

        {/* Optional Footer */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Don’t have an account?{" "}
          <span
            onClick={() => router.push("/register")}
            className="text-[#2F5D50] font-medium cursor-pointer hover:underline"
          >
            Register
          </span>
        </p>

      </div>
    </div>
  );
}