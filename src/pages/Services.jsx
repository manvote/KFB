import { useNavigate } from "react-router-dom";
import {
  Music,
  Crown,
  Briefcase,
  GraduationCap,
  Mic,
  PartyPopper,
} from "lucide-react";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import s1 from "../assets/images/service1.jpg";
import s2 from "../assets/images/service2.jpg";
import s3 from "../assets/images/service3.jpg";
import s4 from "../assets/images/service4.jpg";
import s5 from "../assets/images/service5.jpg";
import s6 from "../assets/images/service6.jpg";

const services = [
  {
    title: "DJ Nights",
    desc:
      "Electrifying nights with world-class DJs, premium sound systems, and stunning light shows that transform venues into unforgettable experiences.",
    image: s1,
    icon: Music,
    includes: [
      "Complete event planning and coordination",
      "Premium venue selection and setup",
      "Professional audio-visual systems",
      "Luxury decor and ambiance design",
      "On-site management and support",
    ],
  },
  {
    title: "Luxury Events",
    desc:
      "Bespoke luxury experiences crafted with meticulous attention to detail, from intimate gatherings to grand galas.",
    image: s2,
    icon: Crown,
    includes: [
      "Complete event planning and coordination",
      "Premium venue selection and setup",
      "Professional audio-visual systems",
      "Luxury decor and ambiance design",
      "On-site management and support",
    ],
  },
  {
    title: "Corporate Events",
    desc:
      "Professional corporate gatherings designed for impact, prestige, and seamless execution.",
    image: s3,
    icon: Briefcase,
    includes: [
      "Conference & seminar planning",
      "Stage & branding setup",
      "AV & presentation systems",
      "Guest & schedule management",
      "On-site coordination",
    ],
  },
  {
    title: "College Culturals",
    desc:
      "High-energy cultural celebrations with powerful performances, staging, and immersive experiences.",
    image: s4,
    icon: GraduationCap,
    includes: [
      "Stage & performance setup",
      "Sound & lighting production",
      "Artist coordination",
      "Audience management",
      "Technical event crew",
    ],
  },
  {
    title: "Music Concerts",
    desc:
      "Large-scale concerts with immersive sound, lighting, and stage production.",
    image: s5,
    icon: Mic,
    includes: [
      "Concert stage production",
      "High-end sound systems",
      "Lighting & visual effects",
      "Artist logistics",
      "Crowd & security planning",
    ],
  },
  {
    title: "Private Parties",
    desc:
      "Exclusive private celebrations crafted for unforgettable moments and lasting memories.",
    image: s6,
    icon: PartyPopper,
    includes: [
      "Customized party themes",
      "Luxury décor & lighting",
      "Music & entertainment",
      "Food & beverage coordination",
      "End-to-end management",
    ],
  },
];

export default function Services() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      {/* HERO SECTION */}
      <section className="pt-40 pb-28 text-center bg-linear-to-b from-[#1a1026] to-black">
        <h1 className="text-4xl md:text-5xl font-serif text-gold">
          Our Elite Services
        </h1>
        <p className="mt-5 max-w-2xl mx-auto text-gray-400">
          From intimate gatherings to grand celebrations, we specialize in
          creating unforgettable experiences with royal luxury and impeccable execution.
        </p>
      </section>

      {/* SERVICES */}
      <section className="py-24 space-y-32 bg-black">
        {services.map((service, index) => {
          const reverse = index % 2 !== 0;
          const Icon = service.icon;

          return (
            <div
              key={index}
              className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-16 items-center group"
            >
              {/* IMAGE */}
              <div
                className={`overflow-hidden rounded-2xl transition-all duration-500 ${
                  reverse ? "md:order-2" : "md:order-1"
                } group-hover:shadow-[0_0_50px_rgba(234,179,8,0.25)]`}
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-105 object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* CONTENT */}
              <div className={`${reverse ? "md:order-1" : "md:order-2"}`}>
                <h2 className="text-3xl font-serif text-gold mb-4 flex items-center gap-3">
                  {/* ICON */}
                  <span className="w-10 h-10 rounded-full border border-gold flex items-center justify-center text-gold">
                    <Icon size={18} />
                  </span>
                  {service.title}
                </h2>

                <p className="text-gray-400 max-w-md leading-relaxed">
                  {service.desc}
                </p>

                {/* INCLUDED */}
                <div className="mt-7 rounded-xl border border-neutral-800 p-6 transition-all duration-500 hover:border-gold hover:shadow-[0_0_40px_rgba(234,179,8,0.25)]">
                  <h4 className="mb-4 font-medium">
                    What’s Included:
                  </h4>

                  <ul className="space-y-3 text-sm">
                    {service.includes.map((item, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="text-gold">•</span>
                        <span className="text-[#b2a796]">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* BUTTON */}
                <button
                  onClick={() => navigate("/contact")}
                  className="btn-gold mt-7"
                >
                  Book This Service
                </button>
              </div>
            </div>
          );
        })}
      </section>

      {/* CTA */}
      <section className="py-28 text-center bg-linear-to-b from-black to-[#1a1026]">
        <h2 className="text-4xl font-serif text-white">
          Ready to Make Your Event Extraordinary?
        </h2>
        <p className="mt-4 text-gray-400">
          Let’s discuss your vision and create an unforgettable experience together.
        </p>

        <button
          onClick={() => navigate("/contact")}
          className="btn-gold mt-10 px-8 py-3 rounded-full font-semibold flex items-center gap-2 mx-auto hover:opacity-90 transition"
        >
          Get a Free Consultation
        </button>
      </section>

      <Footer />
    </>
  );
}
