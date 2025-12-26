import { Target, BookOpen } from "lucide-react";

export default function Mission() {
  return (
  <section className="pt-40 pb-32 bg-linear-to-b from-purple-900/30 to-black text-center">

      <h1 className="text-4xl md:text-6xl text-gold">
        About KFB Events
      </h1>

      <p className="max-w-3xl mx-auto mt-8 text-gray-300">
        Founded with a passion for perfection, KFB Events has redefined luxury
        event management. Every event deserves to be extraordinary.
      </p>

      <div className="container grid md:grid-cols-2 gap-8 mt-20">

        {/* OUR MISSION */}
        <div
          className="
            about-card
            p-8 rounded-xl text-left
            bg-[#0f0f0f]
            border border-white/10
            transition-all duration-300
            hover:border-gold
            hover:shadow-[0_0_30px_rgba(212,175,55,0.35)]
          "
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="
              w-13 h-13
              rounded-full
              border border-gold
              flex items-center justify-center
            ">
              <Target className="w-6 h-6 text-gold" />
            </div>

            <h3 className="text-gold text-2xl">
              Our Mission
            </h3>
          </div>

          <p className="text-gray-300">
            To craft extraordinary experiences that transcend expectations,
            blending royal elegance with cutting-edge event management excellence.
          </p>
        </div>

        {/* OUR VISION */}
        <div
          className="
            about-card
            p-8 rounded-xl text-left
            bg-[#0f0f0f]
            border border-white/10
            transition-all duration-300
            hover:border-gold
            hover:shadow-[0_0_30px_rgba(212,175,55,0.35)]
          "
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="
              w-13 h-13
              rounded-full
              border border-gold
              flex items-center justify-center
            ">
              <BookOpen className="w-6 h-6 text-gold" />
            </div>

            <h3 className="text-gold text-2xl">
              Our Vision
            </h3>
          </div>

          <p className="text-gray-300">
            To be the most sought-after luxury event management company, renowned
            for creating unforgettable moments that last a lifetime.
          </p>
        </div>

      </div>
    </section>
  );
}
