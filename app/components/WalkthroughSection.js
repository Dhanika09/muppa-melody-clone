"use client";

import { useState } from "react";

export default function WalkthroughSection() {
  const [open, setOpen] = useState(false);
  const VIDEO_URL = "https://www.youtube.com/embed/tvZBY5Shq3A";


  return (
    <section
      className="relative w-full h-[550px] md:h-[700px] bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage: `url('/walkthrough-bg.jpg')`, // PLACE YOUR IMAGE HERE
      }}
    >

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* CONTENT */}
      <div className="relative z-10 text-center text-white">

        {/* Play Button */}
        <button
          className="w-28 h-28 md:w-32 md:h-32 rounded-full border-4 border-white flex items-center justify-center mx-auto hover:scale-110 transition"
          onClick={() => setOpen(true)}
        >
          <span className="text-5xl md:text-6xl">▶</span>
        </button>

        {/* Title */}
        <h2 className="mt-6 text-3xl md:text-2xl font-serif tracking-wide">
          WALK THROUGH VIDEO
        </h2>

        {/* More Videos Button */}
        <button
          className="mt-8 bg-white text-black px-10 py-3 text-lg font-serif uppercase border border-black hover:bg-black hover:text-white transition"
        >
          More Videos
        </button>
      </div>

      {/* VIDEO POPUP */}
      {open && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          
          {/* Close Button */}
          <button
            className="absolute top-6 right-6 text-white text-3xl"
            onClick={() => setOpen(false)}
          >
            ✖
          </button>

          {/* VIDEO PLAYER */}


          <div className="w-[90%] md:w-[60%] lg:w-[50%]">
            <iframe
             className="w-full h-[260px] md:h-[420px]"
             src={`${VIDEO_URL}?autoplay=1`}
             title="Walkthrough Video"
             frameBorder="0"
             allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
             allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </section>
  );
}
