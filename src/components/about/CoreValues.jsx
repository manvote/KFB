import {
  Crown,
  Users,
  Sparkles,
  Award
} from "lucide-react";

const values = [
  {
    title: "Luxury Excellence",
    text: "Every event is crafted with royal elegance and meticulous attention to detail.",
    icon: Crown
  },
  {
    title: "Client-Centric",
    text: "Your vision is our mission. We listen, understand, and deliver beyond expectations.",
    icon: Users
  },
  {
    title: "Creative Innovation",
    text: "Pushing boundaries with fresh ideas and cutting-edge event technology.",
    icon: Sparkles
  },
  {
    title: "Proven Track Record",
    text: "500+ successful events and countless satisfied clients speak for our excellence.",
    icon: Award
  }
];

export default function CoreValues() {
  return (
    <section className="section bg-black text-center">
      <h2 className="text-4xl text-gold mb-4">
        Our Core Values
      </h2>

      <p className="text-gray-400 mb-16">
        The principles that guide every event we create.
      </p>

      <div className="container grid sm:grid-cols-2 md:grid-cols-4 gap-8">
        {values.map((v, i) => (
          <div
            key={i}
            className="
              about-card hover-glow
              rounded-xl p-6
              bg-[#0f0f0f]
              transition-all duration-300
            "
          >
            {/* ICON */}
            <div className="flex justify-center mb-6">
              <div
                className="
                  w-16 h-16
                  rounded-full
                  border border-gold
                  flex items-center justify-center
                "
              >
                <v.icon className="w-7 h-7 text-gold" />
              </div>
            </div>

            <h3 className="text-xl text-white mb-3">
              {v.title}
            </h3>

            <p className="text-gray-400">
              {v.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
