const steps = [
  {
    step: "01",
    title: "Submit Requirements",
    desc: "Share your details, topic, deadline, and instructions.",
  },
  {
    step: "02",
    title: "Expert Assignment",
    desc: "We assign the task to a subject-matter expert.",
  },
  {
    step: "03",
    title: "Quality Check",
    desc: "Content is reviewed for quality and plagiarism.",
  },
  {
    step: "04",
    title: "Final Delivery",
    desc: "Get your work delivered before the deadline.",
  },
];

export default function Process() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center">
          Our Simple Process
        </h2>

        <div className="mt-14 grid md:grid-cols-4 gap-8">
          {steps.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition"
            >
              <span className="text-indigo-600 text-3xl font-bold">
                {item.step}
              </span>
              <h3 className="mt-4 text-xl font-semibold">
                {item.title}
              </h3>
              <p className="mt-2 text-gray-600 text-sm">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
