export default function LocationSection() {
  return (
    <section className="w-full bg-[#051537] text-white py-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 px-6">

        {/* LEFT COLUMN */}
        <div className="flex flex-col space-y-12 items-start">

          {/* ⭐ MAIN TITLE (ADDED) ⭐ */}
          <h2 className="text-1xl md:text-2xl font-serif leading-snug uppercase">
            Located in Hyderabad’s <br />
            Futuristic Residential Hub
          </h2>

          {/* 2×2 GRID OF 4 SECTIONS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

            {/* 1️⃣ Tech Hub */}
            <div>
              <h3 className="text-[18px] font-serif uppercase mb-3 tracking-wide">
                Established Tech-hub
              </h3>
              <ul className="space-y-1 text-[12px] leading-relaxed font-light">
                <li>› Wipro Campus, Microsoft Campus and</li>
                <li>› Infosys Campus</li>
                <li>› Capgemini, TCS, Wave rock and CA Technologies</li>
                <li>› Amazon and Franklin Templeton</li>
                <li>› Honeywell and several others</li>
                <li>› ICICI Bank Towers</li>
              </ul>
            </div>

            {/* 2️⃣ Educational Institutions */}
            <div>
              <h3 className="text-[18px] font-serif uppercase mb-3 tracking-wide">
                Educational Institutions
              </h3>
              <ul className="space-y-1 text-[12px] leading-relaxed font-light">
                <li>› Open Minds – A Birla School – <span>3.7 Km</span></li>
                <li>› Manthan International School – <span>4.1 Km</span></li>
                <li>› Samashti International School – <span>5.4 Km</span></li>
                <li>› University of Hyderabad – <span>6.3 Km</span></li>
                <li>› Sridevi Women’s Engineering College – <span>6.8Km</span></li>
                <li>› Sancta Maria International School – <span>8.3Km</span></li>
                <li>› The Gaudium School – <span>9 Km</span></li>
                <li>› Institute of Life Sciences – <span>13Km</span></li>
              </ul>
            </div>

            {/* 3️⃣ Health & Hospitality */}
            <div>
              <h3 className="text-[18px] font-serif uppercase mb-3 tracking-wide">
                Health and Hospitality
              </h3>

              <div className="grid grid-cols-[auto_60px] gap-y-1 text-[12px] leading-relaxed font-light">
                <span>› Citizens Multispecialty Hospital –</span><span>6.8 Km</span>
                <span>› Lemon Tree Hotel –</span><span>7.4 Km</span>
                <span>› Sheraton Hyderabad Hotel –</span><span>8.3 Km</span>
                <span>› Continental Multispecialty Hospitals –</span><span>8.5 Km</span>
                <span>› Hyatt Hyderabad Hotel –</span><span>9.5 Km</span>
                <span>› Holiday Inn Express & Suites –</span><span>16 Km</span>
              </div>
            </div>

            {/* 4️⃣ Connectivity */}
            <div>
              <h3 className="text-[18px] font-serif uppercase mb-3 tracking-wide">
                Connectivity
              </h3>

              <div className="grid grid-cols-[auto_60px] gap-y-1 text-[12px] leading-relaxed font-light">
                <span>› Lingampalli MMTS and Railway Station –</span><span>8.3 Km</span>
                <span>› Gachibowli junction –</span><span>12 Km</span>
                <span>› Airport via ORR –</span><span>35.5 Km</span>
              </div>
            </div>

          </div>

        </div>

        {/* RIGHT SIDE MAP */}
        <div>
          <img
            src="/images/map.png"
            alt="Map"
            className="w-full h-auto rounded-lg shadow-lg"
          />
        </div>

      </div>
    </section>
  );
}
