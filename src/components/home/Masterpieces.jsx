import g1 from "../../assets/images/hero-bg.jpg";
import g2 from "../../assets/images/gallery2.jpg";
import g3 from "../../assets/images/service2.jpg";
import g4 from "../../assets/images/image-4.jpg";
import g5 from "../../assets/images/image-5.jpg";
import g6 from "../../assets/images/service1.jpg";

export default function Masterpieces() {
  const images = [g1, g2, g3, g4, g5, g6];

  return (
    <section className="section bg-dark">
      <div className="container">
        <h2 className="text-4xl text-gold text-center">
          Our Masterpieces
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-12">
          {images.map((img, i) => (
            <img
              key={i}
              src={img}
              alt="Gallery"
              className="h-72 w-full object-cover rounded-xl"
            />
          ))}
        </div>

        {/* Button */}
        <div className="flex justify-center mt-12">
          <a
            href="/gallery"
            className="bg-gold text-dark px-8 py-3 rounded-full font-semibold flex items-center gap-2 hover:opacity-90 transition"
          >
            View Full Gallery →
          </a>
        </div>
      </div>
    </section>
  );
}
