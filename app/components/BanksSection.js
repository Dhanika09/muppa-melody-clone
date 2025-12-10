import Image from "next/image";

export default function BanksSection() {
  return (
    <section className="w-full bg-[#E8E6E1] py-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 px-6">

        {/* LEFT COLUMN – STATUTORY APPROVALS */}
        <div className="flex flex-col justify-center ">
          <h2 className="text-[46px] font-serif text-[#0A1A3F] mb-10">
            Statutory Approvals:
          </h2>

          <ul className="space-y-6 text-[18px] text-[#333] leading-relaxed">
            <li className="flex items-start gap-3">
              <span className="text-3xl leading-none">»</span>
              Environmental clearance by SEIAA, Telangana State
            </li>

            <li className="flex items-start gap-3">
              <span className="text-3xl leading-none">»</span>
              HMDA No. 035626/SKP/R1/U6/HMDA/20032020
            </li>

            <li className="flex items-start gap-3">
              <span className="text-3xl leading-none">»</span>
              TS RERA Registration No. P01100002646  
              <br />
              www.rera.telangana.gov.in
            </li>
          </ul>
        </div>

        {/* RIGHT SIDE – BANK APPROVALS */}
        <div>
          <h2 className="text-[30px] font-serif text-[#0A1A3F] text-center mb-5 ">
            Approved Banks For Home Loan
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">

            {/* PUBLIC SECTOR BANKS */}
            <div className="border border-gray-300 bg-white shadow-md rounded-md overflow-hidden">
              <div className="bg-[#011640] text-white py-4 text-center font-serif text-[20px] tracking-wide">
                PUBLIC SECTOR BANKS
              </div>

              {/* EACH ROW MATCHES SCREENSHOT EXACTLY */}
              <div className="flex flex-col">

                {/* SBI */}
                <div className="bg-white h-[80px] flex justify-center items-center">
                  <img src="/banks/sbi.png" className="h-[75px] w-[150px]  object-contain" alt="SBI" />
                </div>

                {/* BOI */}
                <div className="bg-[#F1F1F1] h-[80px] flex justify-center items-center">
                  <img src="/banks/boi.png" className="h-[75px] w-[150px]  object-contain" alt="Bank of India" />
                </div>

                {/* Union Bank */}
                <div className="bg-white h-[80px] flex justify-center items-center">
                  <img src="/banks/union.png" className="h-[75px] w-[150px] object-contain" alt="Union Bank" />
                </div>

                {/* Bank of Baroda */}
                <div className="bg-[#F1F1F1] h-[80px] flex justify-center items-center">
                  <img src="/banks/bob.png" className="h-[75px] w-[150px]  object-contain" alt="Bank of Baroda" />
                </div>

              </div>
            </div>

            {/* PRIVATE SECTOR BANKS */}
            <div className="border border-gray-300 bg-white shadow-md rounded-md overflow-hidden">
              <div className="bg-[#0A1A3F] text-white py-4 text-center font-serif text-[20px] tracking-wide">
                PRIVATE BANKS
              </div>

              <div className="flex flex-col">

                {/* HDFC */}
                <div className="bg-white h-[50px] flex justify-center items-center">
                  <Image src="/banks/hdfc.png" width={120} height={50} alt="HDFC" className="object-contain" />
                </div>

                {/* ICICI */}
                <div className="bg-[#F1F1F1] h-[50px] flex justify-center items-center">
                  <Image src="/banks/icici.png" width={100} height={50} alt="ICICI" className="object-contain" />
                </div>

                {/* AXIS */}
                <div className="bg-white h-[50px] flex justify-center items-center">
                  <Image src="/banks/axis.png" width={100} height={50} alt="Axis" className="object-contain" />
                </div>

                {/* Kotak */}
                <div className="bg-[#F1F1F1] h-[50px] flex justify-center items-center">
                  <Image src="/banks/kotak.png" width={100} height={50} alt="Kotak" className="object-contain" />
                </div>

                {/* Bajaj */}
                <div className="bg-white h-[50px] flex justify-center items-center">
                  <Image src="/banks/bajaj.png" width={100} height={50} alt="Bajaj" className="object-contain" />
                </div>

                {/* L&T */}
                <div className="bg-[#F1F1F1] h-[50px] flex justify-center items-center">
                  <Image src="/banks/lnt.png" width={100} height={50} alt="L&T" className="object-contain" />
                </div>

                {/* LIC */}
                <div className="bg-white h-[50px] flex justify-center items-center">
                  <Image src="/banks/lic.png" width={80} height={20} alt="LIC HFL" className="object-contain" />
                </div>

              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
