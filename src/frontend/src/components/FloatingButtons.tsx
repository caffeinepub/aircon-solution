import { Link } from "@tanstack/react-router";
import { CalendarDays } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

export default function FloatingButtons() {
  return (
    <div className="floating-btn">
      {/* WhatsApp */}
      <a
        href="https://wa.me/917039337473"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        data-ocid="float.whatsapp.button"
        className="pulse-ring-green flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-xl hover:scale-110 transition-transform"
      >
        <SiWhatsapp className="w-7 h-7" />
      </a>

      {/* Book Now */}
      <Link
        to="/book"
        aria-label="Book Now"
        data-ocid="float.book.button"
        className="pulse-ring flex items-center justify-center w-14 h-14 rounded-full bg-primary text-white shadow-xl hover:scale-110 transition-transform"
      >
        <CalendarDays className="w-6 h-6" />
      </Link>
    </div>
  );
}
