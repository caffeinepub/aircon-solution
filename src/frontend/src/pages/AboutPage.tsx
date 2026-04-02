import { Award, CheckCircle, Clock, Heart, Users } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const stats = [
  { number: "500+", label: "Projects Completed" },
  { number: "5+", label: "Years Experience" },
  { number: "100%", label: "Satisfaction Rate" },
  { number: "24/7", label: "Support Available" },
];

const values = [
  {
    icon: Award,
    title: "Quality Workmanship",
    desc: "We never cut corners. Every installation, repair, and maintenance job is done to the highest industry standards with proper tools and genuine parts.",
  },
  {
    icon: Clock,
    title: "Fast Response",
    desc: "HVAC emergencies don't wait — neither do we. Same-day service for urgent repair requests, with quick turnaround on all jobs.",
  },
  {
    icon: Heart,
    title: "Affordable Pricing",
    desc: "Premium service doesn't have to break the bank. Our transparent pricing and competitive rates make quality HVAC accessible to everyone.",
  },
];

const team = [
  {
    name: "Aabid Shah",
    role: "Lead HVAC Engineer",
    initials: "AS",
    desc: "10+ years experience in HVAC design, VRF systems, and commercial HVAC projects. Certified by industry bodies.",
  },
  {
    name: "Ravi Yadav",
    role: "Senior Technician",
    initials: "RY",
    desc: "Specializes in AC repair, gas filling, and preventive maintenance. Expert in all major AC brands.",
  },
  {
    name: "Arjun Mishra",
    role: "Installation Specialist",
    initials: "AM",
    desc: "Expert in precision AC and VRF system installations. Known for clean, efficient, and safe electrical work.",
  },
];

export default function AboutPage() {
  const scrollRef = useScrollReveal();

  return (
    <div ref={scrollRef}>
      {/* Hero */}
      <section
        className="relative py-24 text-white"
        style={{
          backgroundImage:
            "url('/assets/generated/about-team.dim_800x500.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        data-ocid="about.hero.section"
      >
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-3">
            About AIRCON SOLUTION
          </h1>
          <p className="text-white/80 text-lg max-w-xl mx-auto">
            Siddharth Nagar's most trusted HVAC service company.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-on-scroll">
            <span className="text-primary font-semibold text-sm uppercase tracking-widest">
              Our Story
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold mt-2 mb-6">
              Built on Trust, Driven by Quality
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              AIRCON SOLUTION was founded in Siddharth Nagar, Uttar Pradesh, by
              a team of passionate HVAC engineers who saw the need for fast,
              reliable, and honest AC services in the region. Starting with
              residential AC installations and repairs, we quickly grew to serve
              commercial clients across Siddharth Nagar and surrounding areas.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Today, we handle everything from simple AC servicing to complex
              multi-zone VRF systems for hotels, offices, and educational
              institutions. Our commitment hasn't changed: deliver the highest
              quality workmanship at fair prices, with a smile.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              With over 500 completed projects and a 5-star reputation, AIRCON
              SOLUTION is the HVAC partner you can count on — from the first
              call to the final handover.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-primary">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map(({ number, label }) => (
              <div key={label} className="text-center animate-on-scroll">
                <div className="text-4xl font-extrabold text-white mb-1">
                  {number}
                </div>
                <div className="text-white/80 font-medium text-sm">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-16 bg-brand-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12 animate-on-scroll">
            <h2 className="text-3xl font-extrabold">
              Our Mission &amp; Values
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="animate-on-scroll bg-white rounded-2xl shadow-card p-6 text-center border border-border"
              >
                <div className="w-14 h-14 rounded-2xl bg-brand-50 flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-2">{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12 animate-on-scroll">
            <h2 className="text-3xl font-extrabold mb-2">Our Expert Team</h2>
            <p className="text-muted-foreground">
              Certified, experienced, and dedicated professionals.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {team.map((member, i) => (
              <div
                key={member.name}
                className="animate-on-scroll bg-brand-50 rounded-2xl p-6 text-center border border-brand-100"
                data-ocid={`about.team.item.${i + 1}`}
              >
                <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-extrabold text-white">
                    {member.initials}
                  </span>
                </div>
                <h3 className="font-bold text-base mb-0.5">{member.name}</h3>
                <p className="text-primary font-semibold text-xs mb-3">
                  {member.role}
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {member.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-12 bg-navy text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <Users className="w-10 h-10 text-brand-200 mx-auto mb-4" />
          <h2 className="text-2xl font-extrabold mb-3">
            Licensed, Insured &amp; Certified HVAC Professionals
          </h2>
          <div className="flex flex-wrap justify-center gap-5 mt-6">
            {[
              "GST Registered",
              "Trained Technicians",
              "Fully Insured",
              "5-Star Rated",
              "ISO Quality Process",
            ].map((cert) => (
              <span
                key={cert}
                className="flex items-center gap-1.5 bg-white/10 text-white/90 text-sm px-4 py-2 rounded-full"
              >
                <CheckCircle className="w-4 h-4 text-brand-200" />
                {cert}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
