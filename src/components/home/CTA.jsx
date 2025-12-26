import { useNavigate } from "react-router-dom";
import ctaBg from "../../assets/images/image-4.jpg";

export default function CTA() {
  const navigate = useNavigate();

  return (
    <section
      className="section relative text-center bg-cover bg-center"
      style={{ backgroundImage: `url(${ctaBg})` }}
    >
      {/* Softer Violet + Black Overlay */}
      <div className="absolute inset-0 bg-linear-to-b from-violet-900/30 via-black/90 to-black/90"></div>

      {/* Content */}
      <div className="container relative z-10">
        <h2 className="text-4xl md:text-5xl">
          Ready to Create Your <br />
          <span className="gold-shine-text">Dream Event?</span>
        </h2>

        <p className="text-gray-200 mt-4 max-w-xl mx-auto">
          Let's bring your vision to life with royal elegance and unforgettable
          experiences.
        </p>

        <button
          onClick={() => navigate("/contact")}
          className="btn-gold mt-10 px-8 py-3 rounded-full font-semibold flex items-center gap-2 mx-auto hover:opacity-90 transition"
        >
          Book a Consultation →
        </button>
      </div>
    </section>
  );
}
