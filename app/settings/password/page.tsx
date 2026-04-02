"use client";

import Card from "@/components/Card";
import { useState } from "react";

export default function ChangePasswordPage() {
  const [current, setCurrent] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirm, setConfirm] = useState("");

  const [error, setError] = useState("");

  const handleSave = () => {
    if (!current || !newPass || !confirm) {
      return setError("Please fill all fields");
    }

    if (newPass.length < 6) {
      return setError("New password must be at least 6 characters");
    }

    if (newPass !== confirm) {
      return setError("Passwords do not match");
    }

    setError("");
    alert("Password updated successfully!");
  };

  return (
    <div className="space-y-8">

      {/* Title */}
      <div>
        <h1 className="text-2xl font-semibold text-white">
          Change Password
        </h1>
        <p className="text-gray-400 text-sm">
          Update your account security
        </p>
      </div>

      {/* Form */}
      <Card className="p-6 border border-white/10 bg-white/5 backdrop-blur space-y-6">

        {/* Current Password */}
        <div className="flex flex-col gap-2">
          <label className="text-sm text-gray-400">
            Current Password
          </label>
          <input
            type="password"
            value={current}
            onChange={(e) => setCurrent(e.target.value)}
            className="bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-teal-500 transition"
          />
        </div>

        {/* New Password */}
        <div className="flex flex-col gap-2">
          <label className="text-sm text-gray-400">
            New Password
          </label>
          <input
            type="password"
            value={newPass}
            onChange={(e) => setNewPass(e.target.value)}
            className="bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-teal-500 transition"
          />
        </div>

        {/* Confirm Password */}
        <div className="flex flex-col gap-2">
          <label className="text-sm text-gray-400">
            Confirm Password
          </label>
          <input
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            className="bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-teal-500 transition"
          />
        </div>

        {/* Error */}
        {error && (
          <p className="text-red-400 text-sm">{error}</p>
        )}

        {/* Button */}
        <div className="flex justify-end">
          <button
            onClick={handleSave}
            className="px-6 py-3 rounded-xl bg-red-500 hover:bg-red-600 text-white font-medium transition"
          >
            Update Password
          </button>
        </div>

      </Card>
    </div>
  );
}