"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function HeroSection({ project }) {
  const slides = [
    "/indraprastha/villa.jpg",
    "/indraprastha/slide.jpg",
  ];

  const [index, setIndex] = useState(0);

  const next = () => setIndex((prev) => (prev + 1) % slides.length);
  const prev = () => setIndex((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section
      className="
        relative w-full 
        h-[65vh]           /* Mobile */
        sm:h-[75vh]        /* Tablet */
        md:h-[100vh]       /* Desktop (unchanged) */
        overflow-hidden
      "
    >
      {/* =================== MELODY VIDEO =================== */}
      {project === "melody" && (
        <>
          <video
            src="video.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </>
      )}

      {/* =================== INDRAPRASTHA SLIDER =================== */}
      {project === "indraprastha" && (
        <>
          {/* BACKGROUND IMAGE WITH RESPONSIVE SCALE */}
          <div className="absolute inset-0 overflow-hidden">
            <Image
              src={slides[index]}
              alt="Indraprastha Slide"
              fill
              priority
              quality={100}
              className="
                object-cover
                scale-105 md:scale-110 
                animate-zoomSlow
              "
            />
          </div>

          {/* DARK OVERLAY */}
          <div className="absolute inset-0 bg-black/40"></div>

          {/* TEXT ONLY ON FIRST SLIDE */}
          {index === 0 && (
            <div
              className="
                absolute inset-0 flex flex-col justify-center 
                text-white
                px-4 sm:px-10 md:px-20
                animate-slideUp
              "
            >
              <h1
                className="
                  text-3xl sm:text-4xl md:text-6xl 
                  font-serif leading-tight drop-shadow-lg
                "
              >
                Muppa's <br /> Indraprastha
              </h1>

              <p
                className="
                  text-lg sm:text-xl md:text-2xl 
                  mt-4 sm:mt-6 drop-shadow-lg 
                  max-w-md sm:max-w-xl
                "
              >
                Discover Luxury Living 4BHK Villas for Sale in Tellapur
              </p>

              <button
                className="
                  mt-6 sm:mt-10 
                  bg-white text-black font-serif 
                  text-sm sm:text-lg md:text-xl 
                  px-6 py-3 sm:px-8 sm:py-3 
                  shadow-md hover:bg-gray-100 transition
                "
              >
                Book a Site Visit
              </button>
            </div>
          )}

          {/* SLIDER NAV BUTTONS */}
          <button
            onClick={prev}
            className="
              absolute left-3 sm:left-6 
              top-1/2 -translate-y-1/2 
              bg-black/20 hover:bg-black/40 transition
              p-2 sm:p-3 rounded-full z-[500]
            "
          >
            <ChevronLeft size={24} className="sm:size-30 text-white" />
          </button>

          <button
            onClick={next}
            className="
              absolute right-3 sm:right-6 
              top-1/2 -translate-y-1/2 
              bg-black/20 hover:bg-black/40 transition
              p-2 sm:p-3 rounded-full z-[500]
            "
          >
            <ChevronRight size={24} className="sm:size-30 text-white" />
          </button>
        </>
      )}
    </section>
  );
}
