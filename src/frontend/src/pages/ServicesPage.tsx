import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  CheckCircle,
  Droplets,
  Thermometer,
  Wind,
  Wrench,
  Zap,
} from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const services = [
  {
    icon: Wind,
    title: "AC Installation",
    desc: "We provide professional installation of all types of air conditioning systems — split ACs, window ACs, cassette units, and multi-split configurations. Our certified technicians handle brands like Samsung, LG, Daikin, Voltas, Hitachi, and more. We ensure optimal placement, correct wiring, proper refrigerant levels, and a thorough performance test before handover.",
    points: [
      "All major brands supported",
      "Correct sizing & placement advisory",
      "Warranty on installation workmanship",
      "Clean, dust-free installation process",
    ],
    img: "/assets/generated/ac-installation.dim_600x400.jpg",
  },
  {
    icon: Wrench,
    title: "AC Repair",
    desc: "Is your AC not cooling, making noise, leaking water, or tripping the breaker? Our expert repair team diagnoses and fixes any AC fault quickly. We carry common spare parts, so most repairs are completed in a single visit. Same-day service is available for urgent calls.",
    points: [
      "Cooling & compressor issues",
      "Water leakage & drainage problems",
      "Electrical faults & PCB repair",
      "Noise & vibration diagnosis",
    ],
    img: null,
  },
  {
    icon: Droplets,
    title: "AC Gas Filling",
    desc: "Loss of refrigerant is the most common reason for poor cooling. We recharge your AC with the correct type of refrigerant — R-22, R-32, or R-410A — after performing leak detection and sealing. Our gas-charging process follows safety protocols and industry standards.",
    points: [
      "R-22, R-32, R-410A gases",
      "Electronic leak detection",
      "Pressure testing before refill",
      "Eco-friendly gas handling",
    ],
    img: "/assets/generated/ac-gas-filling.dim_600x400.jpg",
  },
  {
    icon: Thermometer,
    title: "AC Maintenance (AMC)",
    desc: "Regular maintenance extends the life of your AC and keeps energy bills low. We offer Annual Maintenance Contracts (AMC) covering comprehensive cleaning, filter washing, coil cleaning, electrical checks, and refrigerant level verification. Choose from 2-visit, 4-visit, or monthly plans.",
    points: [
      "Filter & coil deep cleaning",
      "Drain pipe flushing",
      "Electrical connection check",
      "Seasonal pre-summer tune-up",
    ],
    img: "/assets/generated/ac-maintenance.dim_600x400.jpg",
  },
  {
    icon: Zap,
    title: "VRF System Installation & Service",
    desc: "Variable Refrigerant Flow (VRF/VRV) systems are the gold standard for commercial buildings, hotels, and large offices. We specialize in designing, installing, and commissioning VRF systems from leading brands — Daikin VRV, Mitsubishi City Multi, and Hitachi Set Free. Our team is trained and certified for multi-zone installations.",
    points: [
      "Daikin, Mitsubishi, Hitachi VRF",
      "Multi-zone design & zoning",
      "Heat recovery systems",
      "BMS integration & commissioning",
    ],
    img: "/assets/generated/vrf-system.dim_600x400.jpg",
  },
  {
    icon: Building2,
    title: "HVAC Solutions",
    desc: "From duct design to complete HVAC project management, we handle complex commercial and industrial projects. Our services include fresh air ventilation systems, precision cooling for server rooms, air handling units (AHUs), and chilled water systems. We follow IS & ASHRAE standards for all designs.",
    points: [
      "Duct design & fabrication",
      "AHU & chiller plant work",
      "Server room precision cooling",
      "Ventilation & IAQ solutions",
    ],
    img: null,
  },
];

export default function ServicesPage() {
  const scrollRef = useScrollReveal();

  return (
    <div ref={scrollRef}>
      {/* Hero */}
      <section
        className="bg-navy py-16 text-white text-center"
        data-ocid="services.hero.section"
      >
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-3">
            Our Services
          </h1>
          <p className="text-white/70 text-lg max-w-xl mx-auto">
            Professional HVAC solutions for homes and businesses in Siddharth
            Nagar, UP.
          </p>
          <nav className="mt-4 text-sm text-white/50" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-brand-200 transition-colors">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-white/80">Services</span>
          </nav>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 flex flex-col gap-14">
          {services.map(({ icon: Icon, title, desc, points, img }, i) => (
            <div
              key={title}
              className={`animate-on-scroll flex flex-col lg:flex-row gap-8 items-center ${
                i % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
              data-ocid={`services.item.${i + 1}`}
            >
              <div className="w-full lg:w-2/5 shrink-0">
                {img ? (
                  <img
                    src={img}
                    alt={title}
                    className="rounded-2xl shadow-card w-full h-64 object-cover"
                  />
                ) : (
                  <div className="rounded-2xl bg-brand-50 w-full h-64 flex items-center justify-center">
                    <Icon className="w-24 h-24 text-brand-200" />
                  </div>
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-11 h-11 rounded-xl bg-brand-50 flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h2 className="text-2xl font-extrabold">{title}</h2>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-5">
                  {desc}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {points.map((p) => (
                    <li
                      key={p}
                      className="flex items-center gap-2 text-sm font-medium"
                    >
                      <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-brand-50" data-ocid="services.cta.section">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-extrabold mb-4">Need a Free Quote?</h2>
          <p className="text-muted-foreground mb-6">
            Contact us today and get a free inspection and estimate for your
            HVAC needs.
          </p>
          <Button
            asChild
            size="lg"
            className="rounded-full bg-primary text-white font-bold px-10"
            data-ocid="services.cta.primary_button"
          >
            <Link to="/book">
              Get a Free Quote <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
