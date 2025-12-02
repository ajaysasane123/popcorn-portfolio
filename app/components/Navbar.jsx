"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  return (
    <nav className="w-full p-5 bg-yellow-100 dark:bg-gray-800 flex justify-between items-center fixed top-0 z-50">
      <h1 className="font-bold text-xl dark:text-white">Ajay Portfolio</h1>
      <div className="space-x-4">
        <Link href="/" className="hover:text-yellow-600 dark:hover:text-yellow-400">
          Home
        </Link>
        <Link href="/projects" className="hover:text-yellow-600 dark:hover:text-yellow-400">
          Projects
        </Link>
        <Link href="/contact" className="hover:text-yellow-600 dark:hover:text-yellow-400">
          Contact
        </Link>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="ml-2 p-1 rounded border dark:border-white"
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
