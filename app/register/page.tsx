"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { axiosInstance } from "@/lib/axios";

export enum Role {
  SUPER_ADMIN = "SUPER_ADMIN",
  MANAGER = "MANAGER",
  RECEPTIONIST = "RECEPTIONIST",
  WAITER = "WAITER",
  COOK = "COOK",
  USER = "USER",
}

export default function RegisterPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: Role.USER,
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axiosInstance.post("/auth/register", form);

      alert("Registration successful 🎉");
      router.push("/login");
    } catch (error: any) {
      alert(error.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#F7F9F8] min-h-screen flex items-center justify-center px-6">
      <div className="bg-white shadow-md rounded-2xl p-10 w-full max-w-md">
        <h1 className="text-3xl font-bold text-[#2F5D50] mb-8 text-center">
          Create Account
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Name */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-600">
              Name
            </label>
            <input
              name="name"
              type="text"
              required
              placeholder="Enter your name"
              onChange={handleChange}
              className="w-full border text-black border-gray-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2F5D50]"
            />
          </div>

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
              className="w-full border text-black border-gray-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2F5D50]"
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
              className="w-full border text-black border-gray-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2F5D50]"
            />
          </div>

          {/* Role Dropdown */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-600">
              Select Role
            </label>
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="w-full border text-black border-gray-200 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2F5D50]"
            >
              {Object.values(Role).map((role) => (
                <option key={role} value={role}>
                  {role.replaceAll("_", " ")}
                </option>
              ))}
            </select>
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#2F5D50] text-white py-3 rounded-xl hover:bg-[#244A40] transition duration-300 shadow-sm disabled:opacity-70"
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account?{" "}
          <span
            onClick={() => router.push("/login")}
            className="text-[#2F5D50] font-medium cursor-pointer hover:underline"
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}