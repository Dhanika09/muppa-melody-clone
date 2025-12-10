"use client";

export default function BrochureForm() {
  return (
    <section className="w-full bg-[#8D99AE] py-30">
      <div className="max-w-6xl mx-auto px-4">

        {/* TITLE */}
        <h2 className="text-center text-white text-[38px] font-serif mb-3 tracking-wide">
          Fill The Details To Get The Detailed Brochure
        </h2>

        {/* FORM START */}
        <form className="space-y-3"> {/* SMALL GAP */}

          {/* NAME */}
          <input
            type="text"
            placeholder="Name"
            className="w-full h-9 bg-white text-black border border-gray-300 px-3 text-[13px] focus:outline-none"
          />

          {/* EMAIL */}
          <input
            type="email"
            placeholder="Email"
            className="w-full h-9 bg-white text-black border border-gray-300 px-3 text-[13px] focus:outline-none"
          />

          {/* PHONE ROW */}
          <div className="flex w-full h-9  gap-2">

            {/* COUNTRY CODE */}
            <div className="flex items-center bg-white border border-gray-300 px-3 h-9">
              <span className="text-lg -mt-[2px]">🇮🇳</span>
              <select className="bg-transparent focus:outline-none ml-1 text-[13px]">
                <option>+91</option>
              </select>
            </div>

            {/* PHONE INPUT */}
            <input
              type="text"
              placeholder="Phone"
              className="flex-1 h-9 bg-white text-black border border-gray-300 px-3 text-[13px] focus:outline-none"
            />
          </div>

          {/* SEND OTP */}
          <button
            type="button"
            className="bg-[#C6C8CB] text-[#333] px-8 h-9 text-[13px] uppercase font-serif border border-gray-500"
          >
            Send OTP
          </button>

          {/* ENTER OTP */}
          <input
            type="text"
            placeholder="Enter OTP"
            className="w-full h-9 bg-white text-black border border-gray-300 px-3 text-[13px] focus:outline-none"
          />

          {/* DISCLAIMER */}
          <p className="text-white font-semibold text-[13px] mt-1">
            Disclaimer: <span className="text-red-500">*</span>
          </p>

          <div className="flex items-start gap-2">
            <input type="checkbox" className="mt-1" />
            <p className="text-white text-[11px] leading-relaxed">
              I authorize Muppa Projects India Pvt Ltd and its representatives to Call,
              SMS, Email, or WhatsApp me about its services and offers. This consent
              overrides any registration for DND / NDNC.
            </p>
          </div>

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            className="bg-[#C6C8CB] text-[#333] px-10 h-9 text-[13px] uppercase font-serif border border-gray-500"
          >
            Submit
          </button>

        </form>
      </div>
    </section>
  );
}
