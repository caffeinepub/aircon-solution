import { Button } from "@/components/ui/button";
import { ExternalLink, Heart, Instagram, MessageCircle } from "lucide-react";
import { useState } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const portfolioItems = [
  {
    img: "/assets/generated/ac-installation.dim_600x400.jpg",
    caption: "Split AC Installation – Residential",
    tag: "Installation",
  },
  {
    img: "/assets/generated/vrf-system.dim_600x400.jpg",
    caption: "VRF System – Commercial Building",
    tag: "VRF",
  },
  {
    img: "/assets/generated/ac-maintenance.dim_600x400.jpg",
    caption: "Preventive Maintenance Service",
    tag: "Maintenance",
  },
  {
    img: "/assets/generated/ac-gas-filling.dim_600x400.jpg",
    caption: "Gas Refilling – R-32 Refrigerant",
    tag: "Gas Filling",
  },
  {
    img: "/assets/generated/ac-installation.dim_600x400.jpg",
    caption: "Cassette AC – Office Space",
    tag: "Installation",
  },
  {
    img: "/assets/generated/vrf-system.dim_600x400.jpg",
    caption: "VRF Multi-Zone – Hotel Project",
    tag: "VRF",
  },
  {
    img: "/assets/generated/ac-maintenance.dim_600x400.jpg",
    caption: "Annual Maintenance Contract",
    tag: "Maintenance",
  },
  {
    img: "/assets/generated/ac-gas-filling.dim_600x400.jpg",
    caption: "Leak Detection & Gas Refill",
    tag: "Gas Filling",
  },
  {
    img: "/assets/generated/ac-installation.dim_600x400.jpg",
    caption: "Window AC Installation",
    tag: "Installation",
  },
  {
    img: "/assets/generated/vrf-system.dim_600x400.jpg",
    caption: "Rooftop HVAC Unit – Commercial",
    tag: "HVAC",
  },
  {
    img: "/assets/generated/ac-maintenance.dim_600x400.jpg",
    caption: "Coil Deep Cleaning Service",
    tag: "Maintenance",
  },
  {
    img: "/assets/generated/ac-gas-filling.dim_600x400.jpg",
    caption: "R-410A Refrigerant Recharge",
    tag: "Gas Filling",
  },
];

const instagramPosts = [
  {
    img: "/assets/generated/ac-installation.dim_600x400.jpg",
    caption:
      "Brand new split AC install ✅ Looking clean! #ACInstallation #HVAC",
    likes: 142,
    comments: 18,
  },
  {
    img: "/assets/generated/vrf-system.dim_600x400.jpg",
    caption: "VRF system commissioned for a commercial client 🏢 #VRFSystem",
    likes: 98,
    comments: 12,
  },
  {
    img: "/assets/generated/ac-maintenance.dim_600x400.jpg",
    caption:
      "Before & After deep clean 🧹 Your AC will thank you! #ACMaintenance",
    likes: 215,
    comments: 31,
  },
  {
    img: "/assets/generated/ac-gas-filling.dim_600x400.jpg",
    caption:
      "Gas refill done right 💨 R-32 recharge with leak test #GasFilling",
    likes: 76,
    comments: 9,
  },
  {
    img: "/assets/generated/ac-installation.dim_600x400.jpg",
    caption: "Multi-split installation for a school campus 🏫 #HVACSolutions",
    likes: 184,
    comments: 24,
  },
  {
    img: "/assets/generated/vrf-system.dim_600x400.jpg",
    caption: "Quality VRF installation — Zero corners cut 💪 #DaikinVRF",
    likes: 133,
    comments: 15,
  },
];

const contentIdeas = [
  {
    day: "Mon",
    type: "Reel",
    title: "Before & After AC Cleaning",
    caption:
      "Watch this 60-second transformation! Your AC makeover is here. DM us to book your service.",
    tags: "#ACCleaning #HVACService #SiddharthNagar #AirconSolution",
  },
  {
    day: "Tue",
    type: "Carousel",
    title: "5 Signs Your AC Needs Repair",
    caption:
      "Swipe to see the top 5 warning signs your AC is crying for help. Don't wait until it breaks completely!",
    tags: "#ACRepair #ACSigns #HVACTips #AirconSolution",
  },
  {
    day: "Wed",
    type: "Post",
    title: "Team at Work – Installation",
    caption:
      "Our expert team at work installing a brand-new split AC. Precision, professionalism, and pride in every job!",
    tags: "#ACInstallation #HVACTeam #SiddharthNagar",
  },
  {
    day: "Thu",
    type: "Story",
    title: "Customer Review Highlight",
    caption:
      "5 stars! We love our customers! Thank you for trusting AIRCON SOLUTION for all your AC needs.",
    tags: "#CustomerReview #HappyCustomer #AirconSolution",
  },
  {
    day: "Fri",
    type: "Reel",
    title: "VRF System Timelapse Install",
    caption:
      "From zero to full VRF system! Commercial HVAC excellence — call us for your project quote!",
    tags: "#VRFSystem #CommercialHVAC #AirconSolution",
  },
  {
    day: "Sat",
    type: "Carousel",
    title: "DIY AC Tips for Summer",
    caption:
      "Keep your AC running efficiently this summer! Swipe for 5 easy tips you can do at home.",
    tags: "#ACSummer #HVACTips #CoolHome #AirconSolution",
  },
  {
    day: "Sun",
    type: "Post",
    title: "Company Story & Team Intro",
    caption:
      "Meet the team behind AIRCON SOLUTION! Based in Siddharth Nagar, we're your local HVAC experts. Follow us for weekly tips!",
    tags: "#TeamAircon #HVAC #SiddharthNagar #LocalBusiness",
  },
];

const tags = [
  "All",
  "Installation",
  "Maintenance",
  "Gas Filling",
  "VRF",
  "HVAC",
];

export default function GalleryPage() {
  const [activeTag, setActiveTag] = useState("All");
  const scrollRef = useScrollReveal();

  const filtered =
    activeTag === "All"
      ? portfolioItems
      : portfolioItems.filter((p) => p.tag === activeTag);

  return (
    <div ref={scrollRef}>
      {/* Hero */}
      <section
        className="bg-navy py-16 text-white text-center"
        data-ocid="gallery.hero.section"
      >
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-3">Our Work</h1>
          <p className="text-white/70 text-lg max-w-xl mx-auto">
            See professional AC &amp; HVAC installations, repairs, and
            maintenance projects.
          </p>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div
            className="flex flex-wrap gap-2 justify-center mb-8"
            data-ocid="gallery.filter.tab"
          >
            {tags.map((tag) => (
              <button
                type="button"
                key={tag}
                onClick={() => setActiveTag(tag)}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition-all ${
                  activeTag === tag
                    ? "bg-primary text-white border-primary"
                    : "border-border text-foreground/70 hover:border-primary hover:text-primary"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            data-ocid="gallery.list"
          >
            {filtered.map((item, i) => (
              <div
                key={`${item.caption}-${i}`}
                className="animate-on-scroll group relative overflow-hidden rounded-2xl shadow-card border border-border"
                data-ocid={`gallery.item.${i + 1}`}
              >
                <img
                  src={item.img}
                  alt={item.caption}
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-navy/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <div>
                    <span className="bg-primary text-white text-xs px-2 py-0.5 rounded-full font-medium mb-2 inline-block">
                      {item.tag}
                    </span>
                    <p className="text-white font-semibold text-sm">
                      {item.caption}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Section */}
      <section className="py-16 bg-brand-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Instagram className="w-6 h-6 text-primary" />
              <h2 className="text-3xl font-extrabold">
                Follow Us on Instagram
              </h2>
            </div>
            <p className="text-muted-foreground">@aircon_soultion_hvac</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
            {instagramPosts.map((post, i) => (
              <div
                key={post.caption}
                className="animate-on-scroll group relative rounded-xl overflow-hidden border border-border shadow-xs"
                data-ocid={`gallery.instagram.item.${i + 1}`}
              >
                <img
                  src={post.img}
                  alt={post.caption}
                  className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-navy/75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3">
                  <p className="text-white text-xs leading-snug mb-2">
                    {post.caption}
                  </p>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 text-white text-xs">
                      <Heart className="w-3 h-3" /> {post.likes}
                    </span>
                    <span className="flex items-center gap-1 text-white text-xs">
                      <MessageCircle className="w-3 h-3" /> {post.comments}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Button
              asChild
              size="lg"
              className="rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 text-white font-bold px-8 border-0 hover:opacity-90"
              data-ocid="gallery.instagram.primary_button"
            >
              <a
                href="https://www.instagram.com/aircon_soultion_hvac"
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Follow on Instagram
              </a>
            </Button>
            <p className="text-muted-foreground text-xs mt-3">
              Real-time Instagram feed · Follow us to see our latest work
            </p>
          </div>
        </div>
      </section>

      {/* Content Planning */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold mb-2">
              Weekly Content Ideas
            </h2>
            <p className="text-muted-foreground">
              Planned content strategy to grow @aircon_soultion_hvac
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {contentIdeas.map((idea, i) => (
              <div
                key={idea.day}
                className="animate-on-scroll bg-navy text-white rounded-2xl p-5 flex flex-col gap-3"
                data-ocid={`gallery.content.item.${i + 1}`}
              >
                <div className="flex items-center gap-2">
                  <span className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
                    {idea.day}
                  </span>
                  <span className="text-brand-200 text-xs font-semibold">
                    {idea.type}
                  </span>
                </div>
                <h3 className="font-bold text-sm leading-snug">{idea.title}</h3>
                <p className="text-white/70 text-xs leading-relaxed flex-1">
                  {idea.caption}
                </p>
                <p className="text-brand-300 text-xs font-mono leading-relaxed">
                  {idea.tags}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
