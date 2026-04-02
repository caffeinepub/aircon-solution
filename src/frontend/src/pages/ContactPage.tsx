import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useState } from "react";
import { SiWhatsapp } from "react-icons/si";
import { toast } from "sonner";
import { useActor } from "../hooks/useActor";
import { useScrollReveal } from "../hooks/useScrollReveal";

const contactCards = [
  {
    icon: Phone,
    title: "Call Us",
    value: "+91 7039337473",
    href: "tel:+917039337473",
    color: "bg-brand-50",
    iconColor: "text-primary",
    ocid: "contact.phone.link",
    external: false,
  },
  {
    icon: SiWhatsapp,
    title: "WhatsApp",
    value: "Chat Now",
    href: "https://wa.me/917039337473",
    color: "bg-green-50",
    iconColor: "text-[#25D366]",
    ocid: "contact.whatsapp.link",
    external: true,
  },
  {
    icon: Mail,
    title: "Email Us",
    value: "aircon.solution@email.com",
    href: "mailto:aircon.solution@email.com",
    color: "bg-brand-50",
    iconColor: "text-primary",
    ocid: "contact.email.link",
    external: false,
  },
  {
    icon: MapPin,
    title: "Our Location",
    value: "Siddharth Nagar, UP, India",
    href: "#map",
    color: "bg-brand-50",
    iconColor: "text-primary",
    ocid: "contact.address.link",
    external: false,
  },
];

export default function ContactPage() {
  const scrollRef = useScrollReveal();
  const { actor } = useActor();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.phone || !form.message) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setSubmitting(true);
    try {
      if (actor) {
        await actor.submitContactMessage({
          name: form.name,
          phone: form.phone,
          email: form.email,
          message: form.message,
          submittedAt: BigInt(Date.now()),
        });
      }

      const rawWaMsg = `Contact Form Message from AIRCON SOLUTION Website\n\nName: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nMessage: ${form.message}`;
      window.open(
        `https://wa.me/917039337473?text=${encodeURIComponent(rawWaMsg)}`,
        "_blank",
      );
      toast.success("Message sent! Opening WhatsApp...");
      setForm({ name: "", phone: "", email: "", message: "" });
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div ref={scrollRef}>
      {/* Hero */}
      <section
        className="bg-navy py-16 text-white text-center"
        data-ocid="contact.hero.section"
      >
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-3">
            Contact Us
          </h1>
          <p className="text-white/70 text-lg">
            We're ready to help with your HVAC needs. Reach out anytime.
          </p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-12 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {contactCards.map(
              ({
                icon: Icon,
                title,
                value,
                href,
                color,
                iconColor,
                ocid,
                external,
              }) => (
                <a
                  key={title}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="animate-on-scroll flex flex-col items-center text-center p-6 rounded-2xl border border-border bg-card hover:shadow-card hover:-translate-y-1 transition-all duration-300"
                  data-ocid={ocid}
                >
                  <div
                    className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center mb-3`}
                  >
                    <Icon className={`w-7 h-7 ${iconColor}`} />
                  </div>
                  <h3 className="font-bold text-base mb-1">{title}</h3>
                  <p className="text-muted-foreground text-sm">{value}</p>
                </a>
              ),
            )}
          </div>
        </div>
      </section>

      {/* Map + Form */}
      <section className="py-10 bg-brand-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Map */}
            <div className="animate-on-scroll" id="map">
              <h2 className="text-2xl font-extrabold mb-4">Find Us</h2>
              <div className="rounded-2xl overflow-hidden border border-border shadow-card">
                <iframe
                  src="https://maps.google.com/maps?q=Siddharth+Nagar+Uttar+Pradesh+India&output=embed"
                  width="100%"
                  height="380"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="AIRCON SOLUTION Location"
                />
              </div>
            </div>

            {/* Contact Form */}
            <div
              className="animate-on-scroll bg-white rounded-2xl shadow-card border border-border p-8"
              data-ocid="contact.form.section"
            >
              <h2 className="text-2xl font-extrabold mb-6">
                Send Us a Message
              </h2>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <Label htmlFor="contact-name">
                    Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="contact-name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    required
                    className="mt-1"
                    data-ocid="contact.name.input"
                  />
                </div>
                <div>
                  <Label htmlFor="contact-phone">
                    Phone Number <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    required
                    className="mt-1"
                    data-ocid="contact.phone.input"
                  />
                </div>
                <div>
                  <Label htmlFor="contact-email">Email</Label>
                  <Input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="mt-1"
                    data-ocid="contact.email.input"
                  />
                </div>
                <div>
                  <Label htmlFor="contact-message">
                    Message <span className="text-destructive">*</span>
                  </Label>
                  <Textarea
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="How can we help you?"
                    rows={4}
                    required
                    className="mt-1"
                    data-ocid="contact.message.textarea"
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  disabled={submitting}
                  className="w-full rounded-full bg-primary text-white font-bold mt-2"
                  data-ocid="contact.submit.button"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />{" "}
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message <MessageCircle className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="py-14 bg-[#25D366]">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <SiWhatsapp className="w-12 h-12 text-white mx-auto mb-4" />
          <h2 className="text-3xl font-extrabold text-white mb-3">
            Chat Directly on WhatsApp
          </h2>
          <p className="text-white/90 mb-6">
            For instant support and quick booking, message us on WhatsApp.
          </p>
          <Button
            asChild
            size="lg"
            className="rounded-full bg-white text-[#25D366] hover:bg-green-50 font-bold px-10"
            data-ocid="contact.whatsapp.primary_button"
          >
            <a
              href="https://wa.me/917039337473"
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp
            </a>
          </Button>
        </div>
      </section>
    </div>
  );
}
