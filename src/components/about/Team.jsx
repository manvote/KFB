import t1 from "../../assets/images/team1.jpg";
import t2 from "../../assets/images/team2.jpg";
import t3 from "../../assets/images/team3.jpg";

export default function Team() {
  const team = [
    { name: "Karan Malhotra", role: "Founder & CEO", img: t1 },
    { name: "Priya Sharma", role: "Creative Director", img: t2 },
    { name: "Rahul Verma", role: "Operations Head", img: t3 },
  ];

  return (
    <section className="section `bg-gradient-to-b` from-purple-950 to-black text-center">
      <h2 className="text-4xl text-gold mb-4">Meet Our Team</h2>
      <p className="text-gray-400 mb-16">
        The passionate professionals behind every unforgettable event.
      </p>

      <div className="container grid sm:grid-cols-2 md:grid-cols-3 gap-8">
        {team.map((m, i) => (
          <div key={i} className="about-card hover-glow">
            <img
              src={m.img}
              alt={m.name}
              className="h-80 w-full object-cover rounded-xl mb-4"
            />
            <h3 className="text-xl text-white">{m.name}</h3>
            <p className="text-gold">{m.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
