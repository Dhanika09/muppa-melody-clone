"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown, Menu, X } from "lucide-react";

export default function Header({ setProject }) {
  const [openProject, setOpenProject] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProjectOpen, setMobileProjectOpen] = useState(false);

  return (
    <header className="w-full bg-white z-[9999] border-b fixed top-0 left-0">
      <div className="max-w-7xl mx-auto px-3 h-24 flex items-center justify-between">

        {/* MOBILE LOGO (LEFT) */}
        <div className="md:hidden flex items-center">
          <Image src="/logo.png" width={90} height={25} alt="Logo" />
        </div>

        {/* DESKTOP LEFT MENU (UNCHANGED) */}
        <nav className="hidden md:flex items-center gap-12 text-[17px] font-serif uppercase tracking-wide text-black">
          <span className="hover:text-red-600 cursor-pointer">Home</span>
          <span className="hover:text-red-600 cursor-pointer">
            Luxury Villas at Special Price
          </span>

          {/* PROJECTS DROPDOWN */}
          <div
            className="relative cursor-pointer"
            onMouseEnter={() => setOpenProject(true)}
            onMouseLeave={() => setOpenProject(false)}
          >
            <span className="flex items-center gap-1 hover:text-red-600">
              Projects <ChevronDown size={14} />
            </span>

            {openProject && (
              <div className="absolute left-0 top-full bg-white border border-gray-300 shadow w-52 py-2 z-[99999]">
                <button
                  onClick={() => setProject("melody")}
                  className="block w-full text-left px-4 py-2 hover:bg-gray-100 font-serif"
                >
                  Muppa Melody
                </button>

                <button
                  onClick={() => setProject("indraprastha")}
                  className="block w-full text-left px-4 py-2 hover:bg-gray-100 font-serif"
                >
                  Muppa Indraprastha
                </button>
              </div>
            )}
          </div>
        </nav>

        {/* DESKTOP LOGO (CENTER) */}
        <div className="hidden md:flex">
          <Image src="/logo.png" width={90} height={25} alt="Logo" />
        </div>

        {/* DESKTOP RIGHT MENU (UNCHANGED) */}
        <nav className="hidden md:flex items-center gap-12 text-[17px] font-serif uppercase">
          <span className="hover:text-red-600 cursor-pointer">Life @ Melody</span>
          <span className="hover:text-red-600 cursor-pointer">Blogs</span>
          <span className="hover:text-red-600 cursor-pointer">Contact Us</span>
        </nav>

        {/* MOBILE HAMBURGER (RIGHT) */}
        <button
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t shadow-lg py-4 px-4 space-y-4">

          <span className="block py-2 border-b font-serif uppercase">
            Home
          </span>

          <span className="block py-2 border-b font-serif uppercase">
            Luxury Villas at Special Price
          </span>

          {/* MOBILE PROJECTS DROPDOWN */}
          <div>
            <div
              className="flex justify-between items-center py-2 border-b uppercase font-serif"
              onClick={() => setMobileProjectOpen(!mobileProjectOpen)}
            >
              <span>Projects</span>
              <ChevronDown
                className={`transition-transform ${mobileProjectOpen ? "rotate-180" : ""}`}
              />
            </div>

            {mobileProjectOpen && (
              <div className="pl-4 space-y-2 mt-2">
                <button
                  onClick={() => {
                    setProject("melody");
                    setMobileOpen(false);
                  }}
                  className="block py-2 w-full text-left font-serif"
                >
                  Muppa Melody
                </button>

                <button
                  onClick={() => {
                    setProject("indraprastha");
                    setMobileOpen(false);
                  }}
                  className="block py-2 w-full text-left font-serif"
                >
                  Muppa Indraprastha
                </button>
              </div>
            )}
          </div>

          <span className="block py-2 border-b font-serif uppercase">Life @ Melody</span>
          <span className="block py-2 border-b font-serif uppercase">Blogs</span>
          <span className="block py-2 font-serif uppercase">Contact Us</span>
        </div>
      )}
    </header>
  );
}
