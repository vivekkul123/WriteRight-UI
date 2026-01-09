const services = [
  "Academic Writing",
  "Statement of Purpose",
  "Resume Writing",
  "Research Papers",
  "Assignment Help",
  "Content Writing",
];

export default function Services() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold">Our Services</h2>

        <div className="mt-12 grid md:grid-cols-3 gap-8">
          {services.map((item, index) => (
            <div
              key={index}
              className="p-6 border rounded-xl hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold">{item}</h3>
              <p className="mt-3 text-gray-600">
                High quality, plagiarism-free professional writing.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
