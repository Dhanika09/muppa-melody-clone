import Image from "next/image";

export default function InfoSection() {
  const infoItems = [
    { icon: "/icons/home.png", title: "2, 2.5, & 3BHK Homes" },
   { icon: "/icons/rightangle.png", title: <>Ranging from <br />1010 sqft. to 1725 sqft.</> },
    { icon: "/icons/unit.png", title: "1054 Units" },
    { icon: "/icons/square.png", title: "8.33 Acres" },
  ];

  return (
    <section className="w-full bg-white py-10">
      <div className="max-w-4xl  grid grid-cols-1 lg:grid-cols-2 gap-1">
        
        {/* LEFT GREY BOX EXACT LIKE SITE */}
        <div className="bg-[#E5E7EB] ml-12 py-35">
          <div className="grid grid-cols-2 gap-y-5 gap-x-5">
            {infoItems.map((item, index) => (
              <div key={index} className="flex flex-col bg-transparent items-center text-center space-y-2">
                <Image

                  src={item.icon}
                  alt={item.title}
                  width={130}
                  height={100}
                  className="object-contain"
                />
                <p className="text-[16px] font-medium text-black font-serif leading-tight">
                  {item.title}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE (TABS + TEXT + BUTTONS) */}
        <div className="flex flex-col space-y-8 px-8  w-[1000px]">

          {/* TABS */}
          <div className="grid grid-cols-3">
            <div className="bg-[#051537] text-white text-center py-5 font-serif text-2xl uppercase">
              Overview
            </div>
            <div className="bg-[#E5E7EB] text-center py-5 font-serif text-2xl uppercase">
              Amenities
            </div>
            <div className="bg-[#E5E7EB] text-center py-5 font-serif text-2xl uppercase">
              7 Marvels
            </div>
          </div>

          {/* DESCRIPTION */}
          <div className="space-y-4 text-[18px] text-gray-800 leading-5 font-light">
            <p>
              Nestled in the serene locale of Tellapur, Muppa Melody beckons with its
              promise of tranquility and modern living. Offering 1054 new flats for sale
              in Hyderabad, featuring 2, 2.5, and 3 BHK flats spread across 7 blocks with
              17 floors each, this residential marvel is set on 8.33 acres.As one of the top builders in Hyderabad, Muppa Projects ensures every flat
              or apartment at Muppa Melody embodies modern elegance and convenience.
              Beyond its sprawling acres and towering structures lies a community where
              every corner resonates with harmony and warmth.
            </p>
          </div>

          {/* BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-15 pt-6">
            <button className="bg-[#051537] text-white px-10 py-9  ml-5 text-xl font-serif uppercase shadow">
              Download Brochure
            </button>

            <button className="border-2 border-[#051537] text-[#051537] px-35 py-8 text-xl font-serif uppercase">
              Floor Plans
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
