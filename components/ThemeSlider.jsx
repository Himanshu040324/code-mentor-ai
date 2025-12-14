"use client";
import { TbMoon, TbSunFilled } from "react-icons/tb";
import { useState, useEffect } from "react";

export default function ThemeSlider() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme") === "dark";
    setDark(saved);
    document.documentElement.classList.toggle("dark", saved);
  }, []);

  const toggleTheme = () => {
    const newTheme = !dark;
    setDark(newTheme);
    document.documentElement.classList.toggle("dark", newTheme);
    localStorage.setItem("theme", newTheme ? "dark" : "light");
  };

  return (
    <button
      onClick={toggleTheme}
      className={`relative w-18 h-9 border-2 rounded-full transition-all py-2 px-2 flex items-center hover:cursor-pointer ${dark ? 'border-white' : 'border-black'}`}

    >
      {/* Animated circle */}
      <div
        className={`absolute w-6 h-6 bg-white rounded-full shadow-md 
          transform transition-all duration-300
          ${dark ? "translate-x-8" : "translate-x-0"}`}
      >
        {/* Inside icon */}
        <div className="flex items-center justify-center w-full h-full text-lg">
          {dark ? <TbMoon /> : <TbSunFilled />}
        </div>
      </div>
    </button>
  );
}