"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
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
      const res = await axiosInstance.post(
        "/auth/login",
        form
      );

  
      localStorage.setItem("token", res.data.token);

      router.push("/dashboard");
    } catch (error: any) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="flex h-screen justify-center items-center">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-80">
        <input
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="border p-2"
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          className="border p-2"
        />
        <button className="bg-black text-white p-2">
          Login
        </button>
      </form>
    </div>
  );
}