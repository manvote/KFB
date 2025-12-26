import heroBg from "../../assets/images/hero-bg.jpg";
import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section
      className="relative min-h-screen bg-cover bg-center flex items-center"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* Violet overlay */}
      <div className="absolute inset-0 bg-[#2b143f]/80"></div>

      {/* CONTENT */}
      <div className="relative z-10 container mx-auto text-center px-4 py-24 md:py-32">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-tight text-white">
          Crafting Royal <br />
          Experiences <br />
          <span className="gold-shine-text">
            & Unforgettable <br className="md:hidden" /> Celebrations
          </span>
        </h1>

        <p className="max-w-xl mx-auto mt-6 text-gray-300">
          DJ Nights • Luxury Events • Weddings • Corporate • Concerts
        </p>

        {/* BUTTONS */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-12">
          <button
            className="btn-gold btn-fix"
            onClick={() => navigate("/contact")}
          >
            Book Your Event →
          </button>

          <button
            className="btn-outline btn-fix"
            onClick={() => navigate("/gallery")}
          >
            Explore Our Work ↓
          </button>
        </div>
      </div>
    </section>
  );
}
