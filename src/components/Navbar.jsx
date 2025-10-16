import React, { useEffect, useState } from "react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Terapkan dark/light class ke body
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark-mode");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled
        ? "bg-[#0b0f19]/60 backdrop-blur-md shadow-lg border-b border-white/10"
        : "bg-transparent"
        }`}
    >
      <div className="flex justify-between items-center px-10 py-8">
        {/* Logo */}
        <h1 className="text-2xl font-extrabold tracking-wide text-white">
          NOVA
        </h1>

        {/* Menu */}
        <ul className="hidden md:flex gap-8 text-gray-300">
          <li className="hover:text-white cursor-pointer">Home</li>
          <li className="hover:text-white cursor-pointer">About</li>
          <li className="hover:text-white cursor-pointer">Case Studies</li>
          <li className="hover:text-white cursor-pointer">Docs</li>
          <li className="hover:text-white cursor-pointer">Integrations</li>
          <li className="hover:text-white cursor-pointer">Careers</li>
          <li className="hover:text-white cursor-pointer">Blog</li>
          <li className="hover:text-white cursor-pointer">FAQ</li>
        </ul>

        <div className="flex items-center space-x-4">
          <a
            href="https://github.com/FznnnNox" // ganti dengan link GitHub kamu
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-gray-300 transition"
          >
            {/* Heroicons: gunakan "mark-github" style dari outline */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-6 h-6"
            >
              <path
                fillRule="evenodd"
                d="M12 2C6.478 2 2 6.484 2 12.02c0 4.43 2.865 8.184 6.839 9.51.5.09.682-.217.682-.483 0-.238-.01-1.024-.014-1.86-2.782.606-3.37-1.342-3.37-1.342-.455-1.159-1.11-1.467-1.11-1.467-.907-.622.069-.609.069-.609 1.004.07 1.532 1.03 1.532 1.03.892 1.537 2.341 1.093 2.912.835.09-.648.35-1.093.637-1.345-2.22-.253-4.555-1.113-4.555-4.95 0-1.093.39-1.988 1.03-2.688-.104-.253-.448-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.563 9.563 0 0112 6.845a9.5 9.5 0 012.504.336c1.91-1.296 2.748-1.026 2.748-1.026.548 1.378.204 2.397.1 2.65.64.7 1.028 1.595 1.028 2.688 0 3.846-2.34 4.694-4.568 4.944.36.31.68.923.68 1.86 0 1.343-.012 2.426-.012 2.756 0 .27.18.578.688.48A10.022 10.022 0 0022 12.02C22 6.484 17.523 2 12 2z"
                clipRule="evenodd"
              />
            </svg>
          </a>
          {/* Tombol Toggle Dark Mode */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="ml-5 p-2 rounded-md text-white hover:bg-white/10 transition"
          >
            {darkMode ? (
              // Icon matahari (light mode)
              <svg xmlns="http://www.w3.org/2000/svg" fill="none"
                viewBox="0 0 24 24" strokeWidth={1.5}
                stroke="currentColor" className="size-6">
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25
                m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227
                -1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636
                M15.75 12a3.75 3.75 0 1 1-7.5 0
                3.75 3.75 0 0 1 7.5 0Z" />
              </svg>
            ) : (
              // Icon bulan (dark mode)
              <svg xmlns="http://www.w3.org/2000/svg" fill="none"
                viewBox="0 0 24 24" strokeWidth={1.5}
                stroke="currentColor" className="size-6">
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M21.752 15.002A9.718 9.718 0 0 1
                18 15.75c-5.385 0-9.75-4.365-9.75-9.75
                0-1.33.266-2.597.748-3.752A9.753 9.753
                0 0 0 3 12a9.75 9.75 0 0 0
                9.75 9.75 9.753 9.753 0 0 0
                9.002-6.748Z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;