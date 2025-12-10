import { FaPhone, FaWhatsapp, FaYoutube, FaFacebook, FaLinkedin } from "react-icons/fa";
import { FiSend } from "react-icons/fi";
import { FaInstagram } from "react-icons/fa";

export default function FixedFooterBar() {
  return (
    <div className="fixed bottom-0 left-0 w-full bg-white shadow-lg py-3 px-6 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* LEFT SIDE */}
        <div className="flex items-center gap-10 text-[#0A1A3F] font-serif text-[20px]">

          {/* Enquiry */}
          <a href="#brochure" className="flex items-center gap-2 hover:text-gray-600">
            <FiSend className="text-2xl" />
            <span>Enquiry</span>
          </a>

          {/* Phone */}
          <a href="tel:9108080808" className="flex items-center gap-2 hover:text-gray-600">
            <FaPhone className="text-xl" />
            <span>9108080808</span>
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/9108080808"
            target="_blank"
            className="flex items-center gap-2 text-green-600 hover:text-green-700"
          >
            <FaWhatsapp className="text-2xl" />
            <span className="text-[#0A1A3F]">9108080808</span>
          </a>
        </div>
        

        {/* RIGHT SIDE SOCIAL ICONS */}
        <div className="flex items-center gap-6 text-3xl">

          <a href="#" className="text-red-500 hover:opacity-70">
            <FaInstagram />
          </a>

          <a href="#" className="text-red-600 hover:opacity-70">
            <FaYoutube />
          </a>

          <a href="#" className="text-blue-600 hover:opacity-70">
            <FaFacebook />
          </a>

          <a href="#" className="text-blue-700 hover:opacity-70">
            <FaLinkedin />
          </a>

        </div>
      </div>
    </div>
  );
}
