import { useEffect } from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function Contact() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="min-h-screen bg-black text-white pt-24 pb-20 px-4">
      {/* HEADER */}
      <div className="max-w-6xl mx-auto text-center mb-16 fade-up">
        <h1 className="text-4xl md:text-5xl font-serif text-gold mb-4">
          Let's Create Magic Together
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Ready to plan your dream event? Get in touch with us and let's bring
          your vision to life with royal elegance.
        </p>
      </div>

      {/* GRID */}
      <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8">
        {/* FORM */}
        <div className="lg:col-span-2 fade-up">
          <div className="bg-[#111] p-8 rounded-xl border border-transparent hover:border-gold hover:shadow-(--shadow-gold) transition-all duration-500">
            <h2 className="text-2xl font-serif mb-6">
              Book Your Event
            </h2>

            <form className="grid md:grid-cols-2 gap-5">
              <Field label="Full Name *" placeholder="John Doe" />
              <Field label="Phone Number *" placeholder="+91 98765 43210" />
              <Field label="Email Address *" placeholder="john@example.com" />
              <SelectField label="Event Type *" />
              <Field label="Event Date *" type="date" />
              <Field label="Event Location *" placeholder="City, Venue Name" full />
              <TextareaField label="Additional Details" full />

              <button
                type="submit"
                className="md:col-span-2 bg-gold text-black py-3 rounded-full font-semibold hover:opacity-90 transition"
              >
                Send Booking Request
              </button>
            </form>
          </div>
        </div>

        {/* INFO CARDS */}
        <div className="space-y-4 fade-up">
          <Info icon={<Phone size={18} />} title="Phone" value="+91 98765 43210" />
          <Info icon={<Mail size={18} />} title="Email" value="info@kfbevents.com" />
          <Info icon={<MapPin size={18} />} title="Location" value="Mumbai, Maharashtra, India" />
          <Info icon={<Clock size={18} />} title="Business Hours" value="Mon – Sat: 9AM – 8PM" />

          <a
            href="https://wa.me/919876543210"
            className="block text-center bg-green-600 hover:bg-green-500 transition py-3 rounded-full font-medium"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>

      {/* MAP */}
      <div className="max-w-6xl mx-auto mt-20 rounded-xl overflow-hidden border border-gray-800 fade-up">
        <iframe
          src="https://www.google.com/maps?q=Mumbai&output=embed"
          className="w-full h-87.5"
          loading="lazy"
          title="Mumbai Map"
        />
      </div>
    </section>
  );
}

/* ===== SMALL COMPONENTS ===== */

function Field({ label, placeholder, type = "text", full }) {
  return (
    <div className={full ? "md:col-span-2" : ""}>
      <label className="text-sm text-gray-400 block mb-1">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full bg-[#1a1a1a] border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-gold"
      />
    </div>
  );
}

function SelectField({ label }) {
  return (
    <div>
      <label className="text-sm text-gray-400 block mb-1">{label}</label>
      <select className="w-full bg-[#1a1a1a] border border-gray-700 rounded-lg px-4 py-2">
        <option>Select event type</option>
        <option>Wedding</option>
        <option>Corporate</option>
        <option>Concert</option>
      </select>
    </div>
  );
}

function TextareaField({ label, full }) {
  return (
    <div className={full ? "md:col-span-2" : ""}>
      <label className="text-sm text-gray-400 block mb-1">{label}</label>
      <textarea
        rows="4"
        placeholder="Tell us more about your event..."
        className="w-full bg-[#1a1a1a] border border-gray-700 rounded-lg px-4 py-2"
      />
    </div>
  );
}

function Info({ icon, title, value }) {
  return (
    <div className="flex gap-4 items-center bg-[#111] p-4 rounded-xl border border-transparent hover:border-gold hover:shadow-(--shadow-gold) transition-all">
      <div className="w-10 h-10 flex items-center justify-center rounded-full border border-gold text-gold">
        {icon}
      </div>
      <div>
        <p className="text-sm text-gray-400">{title}</p>
        <p className="text-sm font-medium">{value}</p>
      </div>
    </div>
  );
}
