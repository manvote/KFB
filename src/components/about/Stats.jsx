const stats = [
  { number: "500+", label: "Events Completed" },
  { number: "15+", label: "Years of Excellence" },
  { number: "50+", label: "Expert Team Members" },
  { number: "98%", label: "Client Satisfaction" },
];

export default function Stats() {
  return (
    <section className="section bg-black">
      <div className="container grid grid-cols-2 md:grid-cols-4 gap-6">

        {stats.map((s, i) => (
          <div key={i} className="about-card hover-glow text-center">
            <h3 className="text-4xl text-gold">{s.number}</h3>
            <p className="mt-2">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
