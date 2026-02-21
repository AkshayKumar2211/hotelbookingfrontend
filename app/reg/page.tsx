"use client";

import { useEffect } from "react";
import { axiosInstance } from "@/lib/axios";

export default function RegisterUsersPage() {
  useEffect(() => {
    const users = [
      { name: "Manager", email: "manager@gmail.com", password: "12345", role: "MANAGER" },
      { name: "Reception", email: "receptionist@gmail.com", password: "12345", role: "RECEPTIONIST" },
      { name: "Waiter", email: "waiter@gmail.com", password: "12345", role: "WAITER" },
      { name: "Cook", email: "cook@gmail.com", password: "12345", role: "COOK" },
      { name: "User", email: "user@gmail.com", password: "12345", role: "USER" },
    ];

    const registerAll = async () => {
      for (let u of users) {
        try {
          const res = await axiosInstance.post("/auth/register", u);
          console.log(`Registered ${u.role}:`, res.data);
        } catch (err: any) {
          console.error(`Failed ${u.role}:`, err.response?.data || err);
        }
      }
      alert("All users processed. Check console logs.");
    };

    registerAll();
  }, []);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <h1 className="text-2xl font-bold text-gray-700">
        Registering users... Check console
      </h1>
    </div>
  );
}