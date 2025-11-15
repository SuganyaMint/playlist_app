import React, { useEffect, useState, useMemo, useContext } from "react";
import { ThemeContext } from "../ThemeContext";

export default function Navber() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  console.log("theme in navber:", theme);

  return (
    <div className="min-h-screen p-6 bg-gray-100 text-gray-800 dark:bg-darkBg dark:text-gray-200 transition-all">
      <div className="max-w-6xl mx-auto grid grid-cols-4 gap-6">
        <div className="col-span-3">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold">Music Playlist App</h1>

            <button
              onClick={toggleTheme}
              className="px-4 py-2 rounded bg-darkCard dark:bg-darkHover text-gray-200 border dark:border-darkBorder border-gray-400 hover:opacity-80"
            >
              {theme === "dark" ? "🌞 Light Mode" : "🌙 Dark Mode"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
