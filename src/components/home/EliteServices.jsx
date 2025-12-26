import s1 from "../../assets/images/service1.jpg";
import s2 from "../../assets/images/service2.jpg";
import s3 from "../../assets/images/service3.jpg";
import s4 from "../../assets/images/service4.jpg";
import s5 from "../../assets/images/service5.jpg";
import s6 from "../../assets/images/service6.jpg";
import { useNavigate } from "react-router-dom";

import {
  Disc3,
  Crown,
  Briefcase,
  GraduationCap,
  HeartHandshake,
  Music
} from "lucide-react";

export default function EliteServices() {
  const navigate = useNavigate();

  const services = [
    {
      title: "DJ Nights",
      img: s1,
      icon: Disc3,
      desc: "Electrifying nights with world-class DJs, premium sound systems, and stunning light shows."
    },
    {
      title: "Luxury Events",
      img: s2,
      icon: Crown,
      desc: "Bespoke luxury experiences crafted with elegance, detail, and exclusivity."
    },
    {
      title: "Corporate Events",
      img: s3,
      icon: Briefcase,
      desc: "Professional corporate gatherings with seamless planning and execution."
    },
    {
      title: "College Culturals",
      img: s4,
      icon: GraduationCap,
      desc: "Vibrant cultural celebrations filled with energy, creativity, and performances."
    },
    {
      title: "Wedding Events",
      img: s5,
      icon: HeartHandshake,
      desc: "Dream weddings designed with royal elegance and unforgettable moments."
    },
    {
      title: "Music Concerts",
      img: s6,
      icon: Music,
      desc: "Large-scale concerts with immersive sound, visuals, and crowd management."
    }
  ];

  return (
    <section
      className="
        relative
        py-32
        bg-[linear-gradient(135deg,#000000_25%,#241233_55%,#000000_85%)]
        overflow-hidden
      "
    >
      <div className="container mx-auto px-4">

        {/* Heading */}
        <h2 className="text-5xl text-gold text-center">
          Our Elite Services
        </h2>

        {/* Subtitle */}
        <p className="max-w-2xl mx-auto text-center text-gray-400 mt-4 leading-relaxed">
          From intimate gatherings to grand celebrations, we bring your vision to life
          <br />
          with unmatched luxury, creativity, and precision.
        </p>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 mt-20">
          {services.map((service, index) => (
            <div
              key={index}
              className="
                group
                rounded-xl
                bg-white/5
                backdrop-blur-md
                border border-white/10
                p-4
                transition-all duration-300
                hover:border-gold/60
                hover:-translate-y-1
              "
            >
              {/* Image */}
              <div className="overflow-hidden rounded-lg mb-4">
                <img
                  src={service.img}
                  alt={service.title}
                  className="
                    h-56 w-full object-cover
                    transition-transform duration-500
                    group-hover:scale-105
                  "
                />
              </div>

              {/* Icon + Title (FIXED ALIGNMENT) */}
              <div className="flex items-center gap-4 mb-3">
                
                {/* Icon Circle */}
                <div className="
                  w-12.5 h-12.5
                  rounded-full
                  border border-gold
                  flex items-center justify-center
                  shrink-0
                ">
                  <service.icon className="w-5 h-5 text-gold" />
                </div>

                {/* Title */}
                <h3 className="text-white text-lg">
                  {service.title}
                </h3>

              </div>

              <p className="text-gray-400 text-sm leading-relaxed">
                {service.desc}
              </p>
            </div>
          ))}
        </div>

        {/* View All Services */}
        <div className="flex justify-center mt-28 pb-8">
          <button
            className="btn-outline btn-fix"
            onClick={() => navigate("/services")}
          >
            View All Services →
          </button>
        </div>

      </div>
    </section>
  );
}
