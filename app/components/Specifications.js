"use client";

import { useState } from "react";

export default function Specifications() {
  const leftItems = [
    "Structure",
    "Painting",
    "Flooring",
    "Electrical and Communication",
    "Fire Safety",
    "Power Backup",
    "Security",
  ];

  const rightItems = [
    "Doors and Windows",
    "LPG",
    "Toilets",
    "WTP",
    "STP",
    "Kitchen",
    "Lifts",
  ];

  // ⭐ ALL UNIQUE CONTENT IN ONE PLACE
  const specContent = {
    Structure: `RCC Shear wall framed structure to withstand wind and seismic loads with Aluminium Shuttering/Formworks. Concrete blocks for non-structural members (wherever needed).`,

    Painting: `Internal Walls & Ceiling: Smooth putty finish with 2 Coats of premium acrylic emulsion paint of reputed make, over a coat of primer.
External Walls: Combination of texture, bubble spray or putty with two coats of exterior emulsion paint & weather proof paints of reputed brand.`,

    Flooring: `Living, Dining, Kitchen, Master Bedroom& Other Bedrooms: 800X800mm size double charged vitrified tiles of reputed brand with spacer joint.
Balconies: Matte finish /anti-skid ceramic tiles with spacer joint of reputed brand.
Toilets: Designer ceramic tile dado with spacer joint up to door height and flooring with matte finish /anti-skid ceramic tiles.
Utility: Glazed ceramic tile dado with spacer joint up to 3′ height with matte finish ceramic tile flooring.
Common Areas: Vitrified tiles flooring of reputed brand.
Staircase: Kota / Tandur Stones.`,

    "Electrical and Communication": `> ISI mark concealed copper wiring with good quality modular switches of reputed brand.
> Power outlets for geysers in all bathrooms.
> Power plug for chimneys, refrigerator, microwave, mixer grinder, water purifier in kitchen.
> Power points for ACs at fixed locations in Master Bedroom and Second Bedroom.
> Provision of electrical piping for power points of ACs at fixed locations in third bedroom and living room.
> TV, Telephone / Internet provision in Master Bedroom and Living Room.`,

    "Fire Safety": `Fire sprinkler system in all corridors, flats and basements. Fire Hydrant, fire alarm and public address systems in all floors and parking areas (Basement). Control panel at main security.`,

    "Power Backup": `> Metered / chargeable DG backup for lights, fans and sockets up to 5 Amps.
> 100% Power backup for essential services (Lifts, WTP, STP & Common areas).`,

    Security: `> Secured Perimeter Walls with Solar Fencing.
> 24/7 security at the gates.
> CCTVs at gates, stilt floor, cellars and club house.
> App-based movement control for visitors, maids and vendors.`,

    "Doors and Windows": `All Doors:
Manufactured / engineered frame & engineered shutter aesthetically designed and fixed with reputed brand hardware.
Windows & French Doors:
UPVC/ Aluminium Alloy Sliding door and windows with track for mosquito mesh of reputed brand.`,

    LPG: `> Supply of gas from centralized gas bank to all individual flats with Pre paid gas meters.`,

    Toilets: `CP Fixtures:
CP Fittings of Jaquar/ Grohe or equivalent. Single lever hot and cold mixtures with shower in every toilet.
> Single lever hot and cold mixture for wash basin in Master Bedroom toilet and pillar cock for wash basin in other bedroom toilets.
Sanitary Fixtures:
Sanitary fixtures of Jaquar/Parryware/Hindware/Cera or equivalent.`,

    WTP: `Water softener plant for bore-well water`,

    STP: `> Sewage treatment plant as per norms.
> Treated sewage water will be used for landscaping and toilet flushing.`,

    Kitchen: `Provision of plumbing points for sink and water purifier.
Note: Granite platform/counter, sink and kitchen dado tiles are not under the scope of the builder’s work.
Utility: Provision for washing machine and one tap for general washing.`,

    Lifts: `Four high speed lifts for each tower with Automatic Rescue Device. (8 to 16 Passenger and service/fire lift)`,
  };

  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-[#CCF1FE] py-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 px-6">
        
        {/* LEFT COLUMN */}
        <div className="space-y-3">
          {leftItems.map((item, index) => (
            <AccordionItem
              key={index}
              title={item}
              content={specContent[item]}
              isOpen={openIndex === index}
              onClick={() => toggle(index)}
            />
          ))}
        </div>

        {/* RIGHT COLUMN */}
        <div className="space-y-3">
          {rightItems.map((item, index) => {
            const rightIndex = index + leftItems.length;
            return (
              <AccordionItem
                key={rightIndex}
                title={item}
                content={specContent[item]}
                isOpen={openIndex === rightIndex}
                onClick={() => toggle(rightIndex)}
              />
            );
          })}
        </div>

      </div>
    </section>
  );
}

function AccordionItem({ title, content, isOpen, onClick }) {
  return (
    <div className="bg-white border border-[#D3E7F2] rounded shadow-sm">
      {/* HEADER */}
      <button
        className="w-full flex justify-between items-center p-4 text-left"
        onClick={onClick}
      >
        <span className="font-serif text-[22px] text-[#0A1A3F] capitalize">
          {title}
        </span>

        <span className="text-2xl font-bold text-[#0A1A3F]">
          {isOpen ? "−" : "+"}
        </span>
      </button>

      {/* CONTENT */}
      {isOpen && (
        <div className="px-4 pb-4 text-[#0A1A3F] text-[14px] leading-relaxed whitespace-pre-line">
          {content}
        </div>
      )}
    </div>
  );
}
