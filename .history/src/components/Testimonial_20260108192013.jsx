const reviews = [
  {
    name: "Amit Sharma",
    role: "MBA Student",
    feedback:
      "Writeright helped me with my SOP. Very professional and timely service.",
  },
  {
    name: "Neha Verma",
    role: "PhD Scholar",
    feedback:
      "Excellent research quality and plagiarism-free content.",
  },
  {
    name: "Rahul Jain",
    role: "Job Seeker",
    feedback:
      "My resume got shortlisted after their expert rewrite.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-[120px] bg-secondary">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-darkgray">
          What Our Clients Say
        </h2>
        <div className="mt-12 grid md:grid-cols-3 gap-8">
          {reviews.map((item, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition"
            >
              <p className="text-graytext text-base">
                “{item.feedback}”
              </p>
              <div className="mt-6">
                <h4 className="font-semibold text-darkgray">{item.name}</h4>
                <span className="text-graytext text-sm">{item.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
