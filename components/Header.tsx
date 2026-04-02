"use client";
document.documentElement.classList.toggle("dark");

import { Bell, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export default function Header() {
  const [dark, setDark] = useState(false);

  // โหลดค่าเดิมจาก localStorage
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      setDark(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  // toggle theme
  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  return (
    <div className="
      flex justify-between items-center
      bg-white dark:bg-gray-800
      p-6 rounded-2xl shadow-md
      transition-colors
    ">
      {/* Left */}
      <div>
        <h1 className="text-xl font-semibold text-gray-800 dark:text-white">
          Hi, Woraprat 👋
        </h1>
        <p className="text-sm text-gray-400">
          Welcome back to your boat control system
        </p>
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">

        {/* 🌙 Toggle */}
        <button
          onClick={() => setDark(!dark)}
          className="
            p-2 rounded-lg
            bg-gray-100 dark:bg-gray-700
            hover:scale-105
            transition
          "
        >
          {dark ? (
            <Sun className="text-yellow-400" />
          ) : (
            <Moon className="text-gray-600" />
          )}
        </button>

        {/* Bell */}
        <Bell className="text-gray-500 dark:text-gray-300 cursor-pointer" />

        {/* User */}
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="font-medium text-gray-800 dark:text-white">
              Woraprat
            </p>
            <p className="text-xs text-gray-400">Admin</p>
          </div>

          <div className="w-10 h-10 bg-teal-500 text-white flex items-center justify-center rounded-full">
            W
          </div>
        </div>
      </div>
    </div>
  );
}