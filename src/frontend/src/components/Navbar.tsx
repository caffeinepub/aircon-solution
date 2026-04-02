import { Button } from "@/components/ui/button";
import { Link, useRouterState } from "@tanstack/react-router";
import { MapPin, Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { SiInstagram, SiLinkedin, SiThreads } from "react-icons/si";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Gallery", to: "/gallery" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  return (
    <header className="sticky top-0 z-40">
      {/* Top utility bar */}
      <div className="bg-brand-600 text-white text-sm py-2">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-4">
            <a
              href="tel:+917039337473"
              className="flex items-center gap-1.5 hover:text-brand-200 transition-colors"
              data-ocid="nav.phone.link"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>+91 7039337473</span>
            </a>
            <span className="hidden sm:flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              Siddharth Nagar, UP, India
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://www.instagram.com/aircon_soultion_hvac"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand-200 transition-colors"
              aria-label="Instagram"
              data-ocid="nav.instagram.link"
            >
              <SiInstagram className="w-4 h-4" />
            </a>
            <a
              href="https://www.threads.com/@aircon_soultion_hvac"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand-200 transition-colors"
              aria-label="Threads"
              data-ocid="nav.threads.link"
            >
              <SiThreads className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com/in/aabid-shah-377009370"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand-200 transition-colors"
              aria-label="LinkedIn"
              data-ocid="nav.linkedin.link"
            >
              <SiLinkedin className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <nav className="bg-white shadow-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 shrink-0"
            data-ocid="nav.home.link"
          >
            <img
              src="/assets/logo-019d4faa-d63a-731f-9150-1b485d7365cc.png"
              alt="AIRCON SOLUTION"
              className="h-10 w-auto object-contain"
            />
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  currentPath === link.to
                    ? "text-primary border-b-2 border-primary pb-0.5"
                    : "text-foreground/70"
                }`}
                data-ocid={`nav.${link.label.toLowerCase()}.link`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Button
              asChild
              className="rounded-full bg-primary text-primary-foreground hover:bg-brand-700 font-semibold px-5"
              data-ocid="nav.book.button"
            >
              <Link to="/book">
                <Phone className="w-4 h-4 mr-1.5" />
                Book an Appointment
              </Link>
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden p-2 rounded-md text-foreground hover:bg-accent transition-colors"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            data-ocid="nav.hamburger.toggle"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile slide menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-white border-t border-border px-4 py-3 flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={`py-2.5 px-3 rounded-md text-sm font-medium transition-colors ${
                  currentPath === link.to
                    ? "bg-brand-50 text-primary"
                    : "text-foreground/70 hover:bg-accent"
                }`}
                data-ocid={`nav.mobile.${link.label.toLowerCase()}.link`}
              >
                {link.label}
              </Link>
            ))}
            <Button
              asChild
              className="mt-2 rounded-full bg-primary text-primary-foreground font-semibold"
              data-ocid="nav.mobile.book.button"
            >
              <Link to="/book" onClick={() => setOpen(false)}>
                Book an Appointment
              </Link>
            </Button>
          </div>
        </div>
      </nav>
    </header>
  );
}
