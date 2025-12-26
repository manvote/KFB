import {
  Award,
  Star,
  Sparkles,
  Users
} from "lucide-react";

export default function WhyChoose() {
  const data = [
    {
      title: "Excellence",
      desc: "We deliver flawless execution with premium quality standards.",
      icon: Award
    },
    {
      title: "Experience",
      desc: "Years of hands-on experience managing elite events.",
      icon: Star
    },
    {
      title: "Exclusivity",
      desc: "Customized, unique events designed only for you.",
      icon: Sparkles
    },
    {
      title: "Expertise",
      desc: "A professional team with deep industry knowledge.",
      icon: Users
    }
  ];

  return (
    <section className="section bg-black">
      <div className="container">
        <h2 className="text-4xl text-gold text-center">
          Why Choose KFB Events
        </h2>

        <div className="grid md:grid-cols-4 gap-8 mt-16">
          {data.map((item, i) => (
            <div
              key={i}
              className="
                card text-center
                bg-dark rounded-xl p-6
                transition-all duration-300 ease-in-out
                hover:bg-[#1a1a1a]
                hover:shadow-[0_0_25px_rgba(212,175,55,0.35)]
                hover:-translate-y-2
              "
            >
              {/* ICON */}
              <div className="flex justify-center mb-6">
                <div className="
                  w-16 h-16
                  rounded-full
                  border border-gold
                  flex items-center justify-center
                ">
                  <item.icon className="w-7 h-7 text-gold" />
                </div>
              </div>

              <h3 className="text-white text-xl mb-3">
                {item.title}
              </h3>

              <p className="text-gray-300">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

