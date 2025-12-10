"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function Footer() {
  const [showMore, setShowMore] = useState(false);

  return (
    <footer className="w-full bg-[#021A4A] text-white py-26">

      {/* Logo */}
      <div className="flex justify-center mb-10">
        <div className="p-3 bg-white rounded-b-2xl shadow-lg">
          <Image src="/logo.png" width={100} height={20} alt="Muppa Logo" />
        </div>
      </div>

      {/* MAIN NAV LINKS */}
      <div className="flex flex-wrap justify-center gap-12 text-[18px] font-serif tracking-wide">
        <a className="hover:text-gray-300">Home</a>
        <a className="hover:text-gray-300">About Us</a>
        <a className="hover:text-gray-300">Projects</a>
        <a className="hover:text-gray-300">Careers</a>
        <a className="hover:text-gray-300">Contact Us</a>
        <a className="hover:text-gray-300">Royal Living @ Indraprastha</a>
      </div>

      {/* SECOND ROW */}
      <div className="flex flex-wrap justify-center mt-10 gap-12 text-[18px] font-serif tracking-wide">
        <a className="hover:text-gray-300 bg-white/10 text-white px-6 py-3">
          Muppa’s Melody
        </a>
        <a className="hover:text-gray-300">Muppa’s Indraprastha</a>
        <a className="hover:text-gray-300">Life @ Melody</a>
        <a className="hover:text-gray-300">Privacy Policy</a>
        <a className="hover:text-gray-300">Blogs</a>
      </div>

      {/* MORE BUTTON */}
      <div className="text-center mt-8 font-serif text-[18px]">
  <button
    onClick={() => setShowMore(!showMore)}
    className={`flex items-center mx-auto gap-2 px-4 py-2 rounded transition-all 
      ${showMore ? "text-red-500" : "text-white"} hover:text-gray-300`}
  >
    {showMore ? (
      <ChevronUp size={22} strokeWidth={1.5} />
    ) : (
      <ChevronDown size={22} strokeWidth={1.5} />
    )}
    More
  </button>
   {/* 🔥 RED LINE BELOW MORE WHEN EXPANDED */}
  {showMore && (
    <div className="border-b-2 border-red-500 w-full max-w-5xl mx-auto mt-3"></div>
  )}

</div>




{/* EXPANDED SECTION */}
{showMore && (
  <div className="max-w-7xl mx-auto mt-12 px-8 grid grid-cols-1 md:grid-cols-2 gap-16 text-[18px] font-serif tracking-wide">

    {/* LEFT COLUMN */}
    <div className="space-y-16">

      {/* ADDRESS */}
      <div className="grid grid-cols-[140px_1fr] gap-6">
        <div className="flex items-center justify-center">
          <h3 className="text-2xl font-serif text-center">Address</h3>
        </div>

        <div className="border-l-2 border-red-500 pl-6 space-y-1 leading-relaxed">
          <p>Muppa Projects India Private Limited</p>
          <p>Muppa’s Prime, Sy. No. 25/P, Osman Nagar, Tellapur</p>
          <p>Ramachandrapuram Mandal, Sangareddy</p>
          <p>Hyderabad, Telangana 502032</p>
          <p>Landmark: Beside Muppa’s Indraprastha</p>
        </div>
      </div>

      {/* EMAIL */}
      <div className="grid grid-cols-[140px_1fr] gap-6">
        <div className="flex items-center justify-center">
          <h3 className="text-2xl font-serif text-center">E-Mail</h3>
        </div>

        <div className="border-l-2 border-red-500 pl-6 space-y-2">
          <p>Sales Team: sales@muppaprojects.com</p>
          <p>Marketing: marketing@muppaprojects.com</p>
          <p>HR Dept: hr@muppaprojects.com</p>
          <p>Purchase: vsuresh@muppaprojects.com</p>
        </div>
      </div>
    </div>


    {/* RIGHT COLUMN */}
    <div className="space-y-16">

      {/* CALL */}
      <div className="grid grid-cols-[140px_1fr] gap-6">
        <div className="flex items-center justify-center">
          <h3 className="text-2xl font-serif text-center">Call</h3>
        </div>

        <div className="border-l-2 border-red-500 pl-6 space-y-2">
          <p>Sales Team: 91 08 08 08 08</p>
          <p>Marketing Team: 99 08 16 63 33</p>
          <p>HR Dept: 70 32 05 73 33</p>
          <p>Purchase Dept: 99 51 59 87 28</p>
        </div>
      </div>

      {/* LOCATION */}
      <div className="grid grid-cols-[140px_1fr] gap-6">
        <div className="flex items-center justify-center">
          <h3 className="text-2xl font-serif text-center">Location</h3>
        </div>

        <div className="border-l-2 border-red-500 pl-6">
          <iframe
            width="100%"
            height="200"
            className="rounded-md"
            loading="lazy"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.490050369102!2d78.3255925110646!3d17.42738948343579!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93fdc8e8eb73%3A0x656b9fc5f3867be3!2sMuppa's%20Prime!5e0!3m2!1sen!2sin!4v1702169982980!5m2!1sen!2sin"
          ></iframe>
        </div>
      </div>

    </div>
  </div>
)}


      {/* COPYRIGHT */}
      <p className="text-center mt-10 text-[14px] opacity-80">
        © 2024 Muppa Projects India Pvt Ltd
      </p>
    </footer>
  );
}
