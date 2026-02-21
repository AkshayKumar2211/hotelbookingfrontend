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

      alert("Registration successful ");
      router.push("/login");
    } catch (error: any) {
      alert(error.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

 return (
  <div className="flex h-screen justify-center items-center bg-gray-900">
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 w-96 bg-white text-black p-8 rounded-2xl shadow-xl"
    >
      <h2 className="text-2xl font-bold text-center text-gray-800">
        Register
      </h2>

      <input
        name="email"
        type="email"
        placeholder="Email"
        required
        onChange={handleChange}
        className="border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
      />

      <input
        name="password"
        type="password"
        placeholder="Password"
        required
        onChange={handleChange}
        className="border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
      />

      <select
        name="role"
        value={form.role}
        onChange={handleChange}
        className="border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
      >
        {Object.values(Role).map((role) => (
          <option key={role} value={role}>
            {role.replaceAll("_", " ")}
          </option>
        ))}
      </select>

      <button
        type="submit"
        disabled={loading}
        className="bg-black text-white py-2 rounded-md hover:opacity-80 transition"
      >
        {loading ? "Registering..." : "Register"}
      </button>
    </form>
  </div>
);
}