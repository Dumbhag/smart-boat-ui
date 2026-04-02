"use client";

import Card from "@/components/Card";
import { useState } from "react";

export default function EditProfilePage() {
  const [name, setName] = useState("Woraprat");
  const [email, setEmail] = useState("woraprat@smartboat.com");

  return (
    <div className="space-y-8">

      {/* Title */}
      <div>
        <h1 className="text-2xl font-semibold text-white">
          Edit Profile
        </h1>
        <p className="text-gray-400 text-sm">
          Update your personal information
        </p>
      </div>

      {/* Form */}
      <Card className="p-6 border border-white/10 bg-white/5 backdrop-blur space-y-6">

        {/* Avatar */}
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-full bg-teal-500 flex items-center justify-center text-xl font-bold text-white">
            W
          </div>

          <button className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition text-sm">
            Change Avatar
          </button>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-2 gap-6">

          {/* Name */}
          <div className="flex flex-col gap-2">
            <label className="text-sm text-gray-400">Full Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-teal-500 transition"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col gap-2">
            <label className="text-sm text-gray-400">Email</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-teal-500 transition"
            />
          </div>

        </div>

        {/* Save */}
        <div className="flex justify-end">
          <button className="px-6 py-3 rounded-xl bg-teal-500 hover:bg-teal-600 text-white font-medium transition">
            Save Changes
          </button>
        </div>

      </Card>
    </div>
  );
}