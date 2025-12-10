import Image from "next/image";

export default function GallerySection() {
  const images = [
    "/gallery/g1.jpg",
    "/gallery/g2.jpg",
    "/gallery/g3.jpg",
    "/gallery/g4.jpg",
    "/gallery/g5.jpg",
    "/gallery/g6.jpg",
  ];

  return (
    <section className="w-full py-20 bg-white">
      {/* Title */}
      <h2 className="text-center text-4xl md:text-5xl font-serif tracking-wide mb-12 text-black">
        Project Gallery
      </h2>

      {/* Image Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-[6px] px-6">
        {images.map((src, index) => (
          <div
            key={index}
            className="relative h-[230px] w-full border border-black overflow-hidden group"
          >
            {/* IMAGE */}
            <Image
              src={src}
              alt={`Gallery Image ${index + 1}`}
              fill
              className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
            />

            {/* DARK OVERLAY ON HOVER */}
            <div className="
              absolute inset-0 
              bg-black/30 
              opacity-0 
              group-hover:opacity-100 
              transition-opacity 
              duration-500
            "></div>

          </div>
        ))}
      </div>
    </section>
  );
}
