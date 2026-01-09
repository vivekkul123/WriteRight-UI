const programs = [
  { title: "Print Writing", img: "/images/programs/print.jpg" },
  { title: "Cursive Writing", img: "/images/programs/cursive.jpg" },
  { title: "Speed Writing", img: "/images/programs/speed.jpg" },
];

export default function Programs() {
  return (
    <section className="py-24 text-center">
      <div className="max-w-300 mx-auto px-6 lg:px-12"> 
      <h2 className="text-3xl font-bold">Our Programs</h2>

      <div className="mt-14 flex justify-center gap-8 flex-wrap">
        {programs.map((p) => (
          <div
            key={p.title}
            className="w-64 bg-white rounded-xl shadow-lg hover:-translate-y-2 transition"
          >
            <img src={p.img} className="h-44 w-full object-cover" />
            <h3 className="py-4 font-semibold">{p.title}</h3>
          </div>
        ))}
      </div>
      <div></div>
    </section>
  );
}
