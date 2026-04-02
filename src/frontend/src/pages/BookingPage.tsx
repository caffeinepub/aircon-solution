import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CalendarDays, CheckCircle, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useActor } from "../hooks/useActor";
import { useScrollReveal } from "../hooks/useScrollReveal";

const serviceOptions = [
  "AC Installation",
  "AC Repair",
  "AC Gas Filling",
  "AC Maintenance",
  "VRF System Installation",
  "HVAC Solution",
  "Other",
];

interface BookingForm {
  name: string;
  phone: string;
  address: string;
  serviceType: string;
  date: string;
  time: string;
  message: string;
}

const EMPTY_FORM: BookingForm = {
  name: "",
  phone: "",
  address: "",
  serviceType: "",
  date: "",
  time: "",
  message: "",
};

export default function BookingPage() {
  const scrollRef = useScrollReveal();
  const { actor } = useActor();
  const [form, setForm] = useState<BookingForm>(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleServiceChange(value: string) {
    setForm((prev) => ({ ...prev, serviceType: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (
      !form.name ||
      !form.phone ||
      !form.address ||
      !form.serviceType ||
      !form.date ||
      !form.time
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setSubmitting(true);
    try {
      if (actor) {
        const preferredDateTime = BigInt(
          new Date(`${form.date}T${form.time}`).getTime(),
        );
        await actor.submitBooking({
          name: form.name,
          phone: form.phone,
          address: form.address,
          serviceType: form.serviceType,
          preferredDateTime,
          message: form.message,
          submittedAt: BigInt(Date.now()),
        });
      }

      const rawMessage = `New Booking Request from AIRCON SOLUTION Website\n\nName: ${form.name}\nPhone: ${form.phone}\nAddress: ${form.address}\nService: ${form.serviceType}\nDate & Time: ${form.date} at ${form.time}\nMessage: ${form.message || "N/A"}`;
      window.open(
        `https://wa.me/917039337473?text=${encodeURIComponent(rawMessage)}`,
        "_blank",
      );
      toast.success("Booking submitted! Opening WhatsApp...");
      setSubmitted(true);
      setForm(EMPTY_FORM);
    } catch (err) {
      console.error(err);
      toast.error("Submission failed. Please try again or call us directly.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div ref={scrollRef}>
      {/* Hero */}
      <section
        className="bg-navy py-16 text-white text-center"
        data-ocid="book.hero.section"
      >
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-3">
            Book a Service
          </h1>
          <p className="text-white/70 text-lg">
            Fill out the form below and we'll confirm your appointment via
            WhatsApp.
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16 bg-brand-50">
        <div className="max-w-2xl mx-auto px-4">
          {submitted && (
            <div
              className="mb-8 bg-green-50 border border-green-200 rounded-2xl p-6 text-center"
              data-ocid="book.success_state"
            >
              <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
              <h2 className="text-xl font-bold text-green-800 mb-1">
                Booking Submitted!
              </h2>
              <p className="text-green-700 text-sm">
                Your booking was received and WhatsApp opened. Our team will
                confirm shortly.
              </p>
              <Button
                onClick={() => setSubmitted(false)}
                variant="outline"
                className="mt-4 border-green-500 text-green-700"
                data-ocid="book.new.secondary_button"
              >
                Book Another Service
              </Button>
            </div>
          )}

          <div
            className="bg-white rounded-2xl shadow-card border border-border p-8"
            data-ocid="book.form.section"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-xl bg-brand-50 flex items-center justify-center">
                <CalendarDays className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-extrabold">Service Booking Form</h2>
                <p className="text-muted-foreground text-sm">
                  All bookings are sent directly to WhatsApp
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="book-name">
                    Full Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="book-name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    required
                    autoComplete="name"
                    className="mt-1"
                    data-ocid="book.name.input"
                  />
                </div>
                <div>
                  <Label htmlFor="book-phone">
                    Phone Number <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="book-phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    required
                    autoComplete="tel"
                    className="mt-1"
                    data-ocid="book.phone.input"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="book-address">
                  Address <span className="text-destructive">*</span>
                </Label>
                <Textarea
                  id="book-address"
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="Your full address (house no, street, locality)"
                  required
                  rows={2}
                  className="mt-1"
                  data-ocid="book.address.textarea"
                />
              </div>

              <div>
                <Label htmlFor="book-service">
                  Service Type <span className="text-destructive">*</span>
                </Label>
                <Select
                  value={form.serviceType}
                  onValueChange={handleServiceChange}
                  required
                >
                  <SelectTrigger
                    className="mt-1"
                    data-ocid="book.service.select"
                  >
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent>
                    {serviceOptions.map((s) => (
                      <SelectItem key={s} value={s}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="book-date">
                    Preferred Date <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="book-date"
                    name="date"
                    type="date"
                    value={form.date}
                    onChange={handleChange}
                    required
                    className="mt-1"
                    data-ocid="book.date.input"
                    min={new Date().toISOString().split("T")[0]}
                  />
                </div>
                <div>
                  <Label htmlFor="book-time">
                    Preferred Time <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="book-time"
                    name="time"
                    type="time"
                    value={form.time}
                    onChange={handleChange}
                    required
                    className="mt-1"
                    data-ocid="book.time.input"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="book-message">Additional Message</Label>
                <Textarea
                  id="book-message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Any specific issues, AC model, or special instructions..."
                  rows={3}
                  className="mt-1"
                  data-ocid="book.message.textarea"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={submitting}
                className="w-full rounded-full bg-primary text-white font-bold text-base py-6 mt-2 shadow-glow"
                data-ocid="book.submit.button"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />{" "}
                    Submitting...
                  </>
                ) : (
                  <>Book Service Now</>
                )}
              </Button>

              <p className="text-muted-foreground text-xs text-center">
                By booking, your details will be sent to WhatsApp for
                confirmation. We'll contact you within 30 minutes.
              </p>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
