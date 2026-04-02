import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  CheckCircle,
  ChevronRight,
  Clock,
  Droplets,
  ExternalLink,
  Instagram,
  Phone,
  PlayCircle,
  Shield,
  Star,
  Thermometer,
  Users,
  Wind,
  Wrench,
  Zap,
} from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const services = [
  {
    icon: Wind,
    title: "AC Installation",
    desc: "Professional split, window, and cassette AC installation with all major brands.",
    img: "/assets/generated/ac-installation.dim_600x400.jpg",
  },
  {
    icon: Wrench,
    title: "AC Repair",
    desc: "Fast diagnosis and repair for all AC problems. Same-day service available.",
    img: null,
  },
  {
    icon: Thermometer,
    title: "AC Maintenance",
    desc: "Annual maintenance contracts and seasonal tune-ups for peak performance.",
    img: "/assets/generated/ac-maintenance.dim_600x400.jpg",
  },
  {
    icon: Zap,
    title: "VRF Systems",
    desc: "Commercial VRF/VRV system installation & servicing — Daikin, Mitsubishi, Hitachi.",
    img: "/assets/generated/vrf-system.dim_600x400.jpg",
  },
  {
    icon: Droplets,
    title: "AC Gas Filling",
    desc: "R-32, R-22, R-410A refrigerant recharging with leak detection.",
    img: "/assets/generated/ac-gas-filling.dim_600x400.jpg",
  },
  {
    icon: Building2,
    title: "HVAC Solutions",
    desc: "Full HVAC design, ducting, and commercial project execution.",
    img: null,
  },
];

const highlights = [
  { icon: Wind, title: "AC Installation" },
  { icon: Wrench, title: "AC Repair" },
  { icon: Thermometer, title: "AC Maintenance" },
  { icon: Zap, title: "VRF Systems" },
];

const trust = [
  {
    icon: Users,
    number: "500+",
    label: "Happy Customers",
    desc: "Residential & commercial clients served",
  },
  {
    icon: Clock,
    number: "Same Day",
    label: "Fast Service",
    desc: "Rapid response, often same-day",
  },
  {
    icon: Shield,
    number: "Certified",
    label: "Technicians",
    desc: "Licensed & insured professionals",
  },
  {
    icon: Star,
    number: "5 Star",
    label: "Rating",
    desc: "100% satisfaction guarantee",
  },
];

const testimonials = [
  {
    name: "Ramesh Kumar",
    location: "Siddharth Nagar",
    rating: 5,
    text: "Excellent service! The team arrived on time and fixed my AC in under an hour. Very professional and affordable. Highly recommended!",
  },
  {
    name: "Priya Sharma",
    location: "Nautanwa",
    rating: 5,
    text: "Got my old AC serviced and gas refilled. Technicians were skilled and courteous. The AC is running perfectly now. Great value for money.",
  },
  {
    name: "Vikram Singh",
    location: "Barhni",
    rating: 5,
    text: "AIRCON SOLUTION installed VRF systems in my office building. The project was completed ahead of schedule. Outstanding quality workmanship!",
  },
];

const workPhotos = [
  {
    src: "/assets/whatsapp_image_2026-03-28_at_12.49.43_am-019d4fb3-95d1-761b-bbd5-8bcb9b8e94d3.jpeg",
    caption: "AC Service",
  },
  {
    src: "/assets/whatsapp_image_2026-03-28_at_12.49.51_am-019d4fb3-9318-71df-82de-113c71a62327.jpeg",
    caption: "AC Installation",
  },
  {
    src: "/assets/whatsapp_image_2026-03-28_at_12.49.55_am-019d4fb3-9392-7333-9593-c262fd8cad01.jpeg",
    caption: "HVAC Work",
  },
  {
    src: "/assets/whatsapp_image_2026-03-28_at_12.49.58_am-019d4fb3-943d-7559-960f-1287cb852392.jpeg",
    caption: "Maintenance",
  },
  {
    src: "/assets/whatsapp_image_2026-03-28_at_12.53.26_am-019d4fb3-934d-777d-aa6e-812838a05988.jpeg",
    caption: "VRF System",
  },
  {
    src: "/assets/whatsapp_image_2026-03-28_at_12.53.27_am-019d4fb3-944f-753a-8781-c023b8b5a0e8.jpeg",
    caption: "AC Repair",
  },
  {
    src: "/assets/whatsapp_image_2026-03-28_at_12.53.28_am-019d4fb3-945e-76ee-a588-6c9b26fcd47e.jpeg",
    caption: "Commercial HVAC",
  },
  {
    src: "/assets/whatsapp_image_2026-03-28_at_12.53.31_am-019d4fb3-946a-705b-9265-5116b912031b.jpeg",
    caption: "Gas Filling",
  },
];

const workVideos = [
  {
    src: "/assets/whatsapp_video_2026-03-28_at_12.49.41_am-019d4fb3-a311-71ca-9d08-09279f0721f4.mp4",
    caption: "AC Installation Work",
    type: "local" as const,
  },
  {
    src: "/assets/whatsapp_video_2026-03-28_at_12.53.29_am-019d4fb3-9fce-713a-857d-806ca343ad9d.mp4",
    caption: "HVAC Project",
    type: "local" as const,
  },
  {
    src: "/assets/whatsapp_video_2026-03-28_at_12.53.32_am-019d4fb3-9b6f-719f-a203-c998213dfc12.mp4",
    caption: "VRF System Install",
    type: "local" as const,
  },
  {
    src: "/assets/whatsapp_video_2026-03-28_at_12.53.35_am-019d4fb3-9ca0-7523-90e8-6c8b68695fc9.mp4",
    caption: "AC Service in Action",
    type: "local" as const,
  },
  {
    src: "https://www.instagram.com/reel/DWmk0Ftkwtg/",
    caption: "Latest Work – Watch on Instagram",
    type: "instagram" as const,
  },
];

export default function HomePage() {
  const scrollRef = useScrollReveal();

  return (
    <div ref={scrollRef}>
      {/* Hero Section */}
      <section
        className="relative min-h-[92vh] flex items-center"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-banner.dim_1400x700.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center top",
        }}
        data-ocid="home.hero.section"
      >
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 py-20 w-full">
          <div className="max-w-2xl animate-fade-up">
            <Badge className="mb-5 bg-brand-500/30 text-brand-200 border-brand-500/40 backdrop-blur-sm text-sm font-medium px-3 py-1">
              ⭐ #1 HVAC Service in Siddharth Nagar
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white uppercase leading-tight tracking-tight mb-5">
              Fast &amp; Reliable
              <br />
              <span className="text-brand-200">AC &amp; HVAC</span> Services
            </h1>
            <p className="text-white/85 text-lg leading-relaxed mb-8 max-w-xl">
              Expert AC Installation, Repair, Maintenance &amp; VRF Systems.
              Serving Siddharth Nagar, Uttar Pradesh with 100% satisfaction
              guarantee.
            </p>
            <div className="flex flex-wrap gap-4 mb-8">
              <Button
                asChild
                size="lg"
                className="rounded-full bg-primary hover:bg-brand-700 text-white font-bold px-8 py-6 text-base shadow-glow"
                data-ocid="home.book.primary_button"
              >
                <Link to="/book">Book Now</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-2 border-white text-white bg-white/10 hover:bg-white hover:text-navy font-bold px-8 py-6 text-base backdrop-blur-sm"
                data-ocid="home.call.secondary_button"
              >
                <a href="tel:+917039337473">
                  <Phone className="w-5 h-5 mr-2" />
                  Call Now
                </a>
              </Button>
            </div>
            <div className="flex flex-wrap gap-5">
              {[
                "Same Day Service",
                "Certified Technicians",
                "Affordable Rates",
              ].map((badge) => (
                <span
                  key={badge}
                  className="flex items-center gap-1.5 text-white/90 text-sm font-medium"
                >
                  <CheckCircle className="w-4 h-4 text-brand-300" />
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Highlight Strip */}
      <section className="relative z-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 -mt-12">
            {highlights.map(({ icon: Icon, title }) => (
              <div
                key={title}
                className="bg-white rounded-2xl shadow-card p-5 flex flex-col items-center text-center hover:shadow-glow hover:-translate-y-1 transition-all duration-300 border border-border"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center mb-3">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-sm text-foreground">
                  {title}
                </h3>
                <Link
                  to="/services"
                  className="mt-1 text-xs text-primary flex items-center gap-0.5 hover:gap-1.5 transition-all font-medium"
                >
                  Learn More <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All Services Section */}
      <section className="py-20 bg-white" data-ocid="home.services.section">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12 animate-on-scroll">
            <span className="text-primary font-semibold text-sm uppercase tracking-widest">
              What We Do
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold mt-2 mb-4">
              Our Professional Services
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Comprehensive AC &amp; HVAC solutions for homes and businesses
              across Siddharth Nagar.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map(({ icon: Icon, title, desc, img }) => (
              <div
                key={title}
                className="animate-on-scroll group bg-white rounded-2xl border border-border shadow-xs hover:shadow-card hover:-translate-y-1 transition-all duration-300 overflow-hidden"
              >
                {img && (
                  <div className="h-44 overflow-hidden">
                    <img
                      src={img}
                      alt={title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}
                {!img && (
                  <div className="h-44 bg-brand-50 flex items-center justify-center">
                    <Icon className="w-16 h-16 text-brand-200" />
                  </div>
                )}
                <div className="p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-9 h-9 rounded-lg bg-brand-50 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-bold text-base">{title}</h3>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                    {desc}
                  </p>
                  <Link
                    to="/services"
                    className="text-primary font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all"
                  >
                    View Details <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 bg-brand-50" data-ocid="home.trust.section">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {trust.map(({ icon: Icon, number, label, desc }) => (
              <div key={label} className="animate-on-scroll text-center">
                <div className="w-14 h-14 rounded-2xl bg-white shadow-card flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <div className="text-2xl font-extrabold text-foreground">
                  {number}
                </div>
                <div className="font-bold text-sm text-foreground">{label}</div>
                <p className="text-muted-foreground text-xs mt-1">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Work Section */}
      <section className="py-20 bg-white" data-ocid="home.ourwork.section">
        <div className="max-w-7xl mx-auto px-4">
          {/* Section Header */}
          <div className="text-center mb-12 animate-on-scroll">
            <span className="text-primary font-semibold text-sm uppercase tracking-widest">
              Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold mt-2 mb-3">
              Our Work
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Real projects by our certified technicians — see the quality we
              deliver every day.
            </p>
          </div>

          {/* Photos Subsection */}
          <div className="mb-14">
            <div className="flex items-center gap-3 mb-6 animate-on-scroll">
              <div className="w-1 h-7 rounded-full bg-primary" />
              <h3 className="text-xl font-bold text-foreground">Our Photos</h3>
            </div>
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
              data-ocid="home.ourwork.photos.grid"
            >
              {workPhotos.map((photo, idx) => (
                <div
                  key={photo.src}
                  className="animate-on-scroll group rounded-2xl overflow-hidden border border-border shadow-card bg-white hover:shadow-glow hover:-translate-y-1 transition-all duration-300"
                  data-ocid={`home.ourwork.photos.item.${idx + 1}`}
                >
                  <div className="h-[220px] overflow-hidden">
                    <img
                      src={photo.src}
                      alt={photo.caption}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                  </div>
                  <div className="px-4 py-3 bg-white">
                    <p className="text-sm font-semibold text-foreground text-center">
                      {photo.caption}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Videos Subsection */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6 animate-on-scroll">
              <div className="w-1 h-7 rounded-full bg-primary" />
              <h3 className="text-xl font-bold text-foreground">Our Videos</h3>
              <span className="flex items-center gap-1 text-xs text-muted-foreground font-medium ml-1">
                <PlayCircle className="w-4 h-4 text-primary" />
                Watch our technicians in action
              </span>
            </div>
            <div
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
              data-ocid="home.ourwork.videos.grid"
            >
              {workVideos.map((video, idx) =>
                video.type === "instagram" ? (
                  <a
                    key={video.src}
                    href={video.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="animate-on-scroll group rounded-2xl overflow-hidden border border-border shadow-card bg-white hover:shadow-glow hover:-translate-y-1 transition-all duration-300 flex flex-col no-underline"
                    data-ocid={`home.ourwork.videos.item.${idx + 1}`}
                  >
                    {/* Instagram Reel Preview Card */}
                    <div className="w-full aspect-video bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 flex flex-col items-center justify-center gap-3 rounded-t-xl">
                      <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border-2 border-white/40">
                        <Instagram className="w-8 h-8 text-white" />
                      </div>
                      <div className="text-white text-center px-4">
                        <p className="font-bold text-base">Instagram Reel</p>
                        <p className="text-white/80 text-xs mt-1">
                          @aircon_soultion_hvac
                        </p>
                      </div>
                      <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-1.5 mt-1">
                        <PlayCircle className="w-4 h-4 text-white" />
                        <span className="text-white text-xs font-semibold">
                          Watch on Instagram
                        </span>
                        <ExternalLink className="w-3 h-3 text-white" />
                      </div>
                    </div>
                    <div className="px-4 py-3 bg-white">
                      <p className="text-sm font-semibold text-foreground text-center">
                        {video.caption}
                      </p>
                    </div>
                  </a>
                ) : (
                  <div
                    key={video.src}
                    className="animate-on-scroll rounded-2xl overflow-hidden border border-border shadow-card bg-white hover:shadow-glow transition-all duration-300"
                    data-ocid={`home.ourwork.videos.item.${idx + 1}`}
                  >
                    {/* biome-ignore lint/a11y/useMediaCaption: HVAC work videos have no captions available */}
                    <video
                      src={video.src}
                      controls
                      playsInline
                      className="w-full rounded-t-xl"
                      preload="metadata"
                    />
                    <div className="px-4 py-3 bg-white">
                      <p className="text-sm font-semibold text-foreground text-center">
                        {video.caption}
                      </p>
                    </div>
                  </div>
                ),
              )}
            </div>
          </div>

          {/* View All Button */}
          <div className="text-center animate-on-scroll">
            <Button
              asChild
              size="lg"
              className="rounded-full bg-primary hover:bg-brand-700 text-white font-bold px-10 py-6 text-base shadow-glow"
              data-ocid="home.ourwork.primary_button"
            >
              <Link to="/gallery">
                View All Work <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section
        className="py-20 bg-brand-50"
        data-ocid="home.testimonials.section"
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12 animate-on-scroll">
            <span className="text-primary font-semibold text-sm uppercase tracking-widest">
              Client Reviews
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold mt-2">
              What Our Customers Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="animate-on-scroll bg-white rounded-2xl p-6 border border-brand-100"
                data-ocid={`home.testimonials.item.${testimonials.indexOf(t) + 1}`}
              >
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: t.rating }, (_, idx) => (
                    <Star
                      key={`star-${t.name}-${idx}`}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-foreground/80 text-sm leading-relaxed mb-4 italic">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div>
                  <p className="font-bold text-sm">{t.name}</p>
                  <p className="text-muted-foreground text-xs">{t.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-primary" data-ocid="home.cta.section">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Ready to Book Your AC Service?
          </h2>
          <p className="text-white/85 mb-8 text-lg">
            Get same-day service from certified HVAC professionals.
          </p>
          <Button
            asChild
            size="lg"
            className="rounded-full bg-white text-primary hover:bg-brand-50 font-bold px-10 py-6 text-base shadow-lg"
            data-ocid="home.cta.primary_button"
          >
            <Link to="/book">Book Now →</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
