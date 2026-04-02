import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { SiInstagram, SiLinkedin, SiThreads, SiWhatsapp } from "react-icons/si";

const services = [
  "AC Installation",
  "AC Repair",
  "AC Gas Filling",
  "AC Maintenance",
  "VRF System Installation",
  "HVAC Solutions",
];

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Gallery", to: "/gallery" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
  { label: "Book Now", to: "/book" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* About column */}
        <div>
          <div className="mb-4">
            <img
              src="/assets/logo-019d4faa-d63a-731f-9150-1b485d7365cc.png"
              alt="AIRCON SOLUTION"
              className="h-12 w-auto object-contain"
            />
          </div>
          <p className="text-white/70 text-sm leading-relaxed mb-5">
            Fast, reliable, and affordable AC &amp; HVAC services in Siddharth
            Nagar, UP. Licensed technicians. Same-day service available.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://www.instagram.com/aircon_soultion_hvac"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 hover:text-brand-200 transition-colors"
              aria-label="Instagram"
              data-ocid="footer.instagram.link"
            >
              <SiInstagram className="w-5 h-5" />
            </a>
            <a
              href="https://www.threads.com/@aircon_soultion_hvac"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 hover:text-brand-200 transition-colors"
              aria-label="Threads"
              data-ocid="footer.threads.link"
            >
              <SiThreads className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com/in/aabid-shah-377009370"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 hover:text-brand-200 transition-colors"
              aria-label="LinkedIn"
              data-ocid="footer.linkedin.link"
            >
              <SiLinkedin className="w-5 h-5" />
            </a>
            <a
              href="https://wa.me/917039337473"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 hover:text-green-400 transition-colors"
              aria-label="WhatsApp"
              data-ocid="footer.whatsapp.link"
            >
              <SiWhatsapp className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-brand-200 mb-4">
            Services
          </h3>
          <ul className="space-y-2">
            {services.map((s) => (
              <li key={s}>
                <Link
                  to="/services"
                  className="text-white/70 text-sm hover:text-brand-200 transition-colors"
                >
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-brand-200 mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2">
            {quickLinks.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="text-white/70 text-sm hover:text-brand-200 transition-colors"
                  data-ocid={`footer.${l.label.toLowerCase().replace(" ", "-")}.link`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-brand-200 mb-4">
            Contact Us
          </h3>
          <ul className="space-y-3">
            <li>
              <a
                href="tel:+917039337473"
                className="flex items-start gap-2 text-white/70 text-sm hover:text-brand-200 transition-colors"
                data-ocid="footer.phone.link"
              >
                <Phone className="w-4 h-4 mt-0.5 shrink-0" />
                +91 7039337473
              </a>
            </li>
            <li>
              <a
                href="mailto:aircon.solution@email.com"
                className="flex items-start gap-2 text-white/70 text-sm hover:text-brand-200 transition-colors"
                data-ocid="footer.email.link"
              >
                <Mail className="w-4 h-4 mt-0.5 shrink-0" />
                aircon.solution@email.com
              </a>
            </li>
            <li className="flex items-start gap-2 text-white/70 text-sm">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
              Siddharth Nagar, Uttar Pradesh, India
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-white/50">
          <span>&copy; {year} AIRCON SOLUTION. All rights reserved.</span>
          <span>
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand-200 transition-colors underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
