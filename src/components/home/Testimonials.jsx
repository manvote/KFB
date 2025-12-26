export default function Testimonials() {
  return (
    <section className="bg-black py-24">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Heading */}
        <h2 className="text-center text-5xl font-serif text-gold">
          Client Testimonials
        </h2>
        <p className="text-center text-gray-400 mt-4">
          Hear from those who've experienced the KFB Events difference.
        </p>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-10 mt-20">

          {/* Testimonial 1 */}
          <div className="bg-[#0f0f0f] rounded-2xl p-8 transition-all duration-500
                          hover:border hover:border-gold
                          hover:shadow-[0_0_25px_rgba(212,175,55,0.35)]">
            <div className="flex gap-1 mb-6 text-gold">
              ★★★★★
            </div>
            <p className="text-gray-300 italic leading-relaxed">
              “KFB Events transformed our corporate gala into an unforgettable
              experience. The attention to detail and professionalism was
              outstanding.”
            </p>
            <h4 className="text-gold mt-6 font-serif text-lg">
              Rajesh Kumar
            </h4>
            <span className="text-gray-500 text-sm">
              CEO, Tech Innovations
            </span>
          </div>

          {/* Testimonial 2 */}
          <div className="bg-[#0f0f0f] rounded-2xl p-8 transition-all duration-500
                          hover:border hover:border-gold
                          hover:shadow-[0_0_25px_rgba(212,175,55,0.35)]">
            <div className="flex gap-1 mb-6 text-gold">
              ★★★★★
            </div>
            <p className="text-gray-300 italic leading-relaxed">
              “Our dream wedding came true! From the grand decor to seamless
              coordination, KFB Events made our special day absolutely magical.”
            </p>
            <h4 className="text-gold mt-6 font-serif text-lg">
              Priya & Arjun
            </h4>
            <span className="text-gray-500 text-sm">
              Wedding Clients
            </span>
          </div>

          {/* Testimonial 3 */}
          <div className="bg-[#0f0f0f] rounded-2xl p-8 transition-all duration-500
                          hover:border hover:border-gold
                          hover:shadow-[0_0_25px_rgba(212,175,55,0.35)]">
            <div className="flex gap-1 mb-6 text-gold">
              ★★★★★
            </div>
            <p className="text-gray-300 italic leading-relaxed">
              “Working with KFB Events for our annual conference was a pleasure.
              They handled every aspect with royal elegance and precision.”
            </p>
            <h4 className="text-gold mt-6 font-serif text-lg">
              Dr. Meera Sharma
            </h4>
            <span className="text-gray-500 text-sm">
              Event Organizer
            </span>
          </div>

        </div>
      </div>
    </section>
  );
}
