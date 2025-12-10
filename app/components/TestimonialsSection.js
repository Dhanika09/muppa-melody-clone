export default function Testimonials() {
  return (
    <section className="w-full bg-[#E5E8EF] py-20">

      {/* Heading */}
      <div className="text-center max-w-4xl mx-auto px-6">
        <h2 className="font-serif text-[44px] text-[#0A1A3F] tracking-wide mb-4 uppercase">
          TESTIMONIALS
        </h2>

        <p className="text-[#333] text-[14px] leading-relaxed mb-1 text-left">
  Discover what makes our community special by hearing directly from those who live here.
  Our residents have found their dream homes, their stories reflect the quality of life
  and the peace of mind that come with living in a place designed for comfort and convenience.
</p>


        <p className="text-[#333] text-[18px] font-medium leading-relaxed">
          Explore Muppa projects today.
        </p>
      </div>

      {/* WIDER, SHORTER BOXES */}
      <div className="max-w-8xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 mt-14 px-10">

        {/* OUTER WHITE BOX */}
        <div className="bg-white p-4 shadow-sm">

          {/* INNER BLACK BORDER BOX */}
          <div className="border border-black px-10 py-6">
          <p className="text-[80px] text-black leading-none mb-4 mx-auto w-fit">❝</p>
            <p className="text-[#333] text-[17px] leading-[1.5] mb-6">
              "Thrilled with my flat at Muppa Melody! Impeccable attention to detail,
              exceeded expectations. Smooth buying process, incredibly helpful team."
            </p>

           <p className="text-[#54595F] text-[18px] font-semibold tracking-wide text-center">
  KANGANA SHARMA
</p>


          </div>
        </div>

        {/* OUTER WHITE BOX */}
        <div className="bg-white p-4 shadow-sm">

          {/* INNER BLACK BORDER BOX */}
          <div className="border border-black px-10 py-6">
          <p className="text-[80px] text-black leading-none mb-4 mx-auto w-fit">❝</p>

            <p className="text-[#333] text-[17px] leading-[1.5] mb-6">
              "Absolutely delighted with my purchase at Muppa Melody! Outstanding
              quality, spacious rooms, modern facilities. Feels like home."
            </p>

            <p className="text-[#54595F] text-[18px] font-semibold tracking-wide text-center">
              RAM RAVURI
            </p>

          </div>
        </div>

      </div>
    </section>
  );
}
